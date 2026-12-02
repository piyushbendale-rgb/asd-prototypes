/**
 * Reusable async polling utility with backoff strategies, abort support, and duplicate prevention.
 * startPolling(options) → stops any existing poller for the same key → starts a new Poller
 * Each poll cycle: run pollingFn → on success: reset retries, schedule next
 *                               → on error: retry up to maxRetries, then stop
 *                               → on abort: exit silently
 *
 * Tab visibility: call syncPollingVisibility(isVisible) whenever the tab's visibility changes
 * (see useVisibilityChange). Every live poller pauses — no timer, no request — while the tab is
 * hidden, and fetches immediately on the next visible transition before resuming its normal cadence.
 * Backoff/retry state is untouched by pause/resume, unlike startPolling/resumePolling.
 *
 * Leader tab: one tab per browser is elected leader (see useElectBrowserTabLeader). Pollers that opt in with
 * `runInHiddenLeaderTab` keep running in the leader even while it is hidden, so at least one tab
 * keeps making authenticated requests (and the auth interceptor keeps refreshing the session).
 * Their timing is unchanged while hidden — a poller behaves the same whether its tab is visible or
 * hidden — and when the leader tab becomes visible again they refetch immediately, like a resumed poller.
 */
export type StopReason = 'manual' | 'maxRetries';

/** Passed into every pollingFn call so the fn can control its own lifecycle. */
export interface PollingContext {
    /** Permanently stops polling from inside the fn. */
    stop: () => void;
    /** Overrides the calculated delay for the next poll cycle only. */
    setNextDelay: (_ms: number) => void;
}

export interface PollingOptions {
    /** Unique key for this poller. Starting a new poll with the same key kills the previous one. */
    key: string;
    /** The async work to run each poll cycle. Receives a ctx for lifecycle control. */
    pollingFn: (_ctx: PollingContext) => Promise<void> | void;
    /**
     * Delay growth strategy between polls.
     * - fixed:       always `interval`
     * - linear:      interval × (1 + attemptCount)
     * - exponential: interval × 2^attemptCount
     * All capped at `maxDelay`. Default: 'fixed'
     */
    strategy?: 'fixed' | 'linear' | 'exponential';
    /** Base delay in ms. Default: 5000 */
    interval?: number;
    /** Hard delay ceiling in ms. Default: 60000 */
    maxDelay?: number;
    /** Consecutive failures allowed before giving up. Default: 3 */
    maxRetries?: number;
    /** When false, the first poll is delayed by `interval`. Default: true */
    startImmediately?: boolean;
    /** Called when the poller stops, with the reason why. Useful for updating UI state. */
    onStop?: (_reason: StopReason) => void;
    /** Keep polling while the tab is hidden if this tab is the leader tab. Default: false */
    runInHiddenLeaderTab?: boolean;
}

const activePolls = new Map<string, Poller>();

const isCurrentTabVisible = (): boolean =>
    typeof document === 'undefined' ? true : document.visibilityState === 'visible';

let isDocumentVisible = isCurrentTabVisible();
let isLeaderTab = false;

/** Called on every tab visibility change; pauses or resumes every live poller in this tab. */
export function syncPollingVisibility(isVisible: boolean): void {
    if (isDocumentVisible === isVisible) return;
    isDocumentVisible = isVisible;
    activePolls.forEach(poller => isVisible ? poller.onTabVisible() : poller.syncRunState());
}

/** Called when this tab gains or loses leadership; resumes or pauses pollers that run in a hidden leader. */
export function syncPollingLeadership(isLeader: boolean): void {
    if (isLeaderTab === isLeader) return;
    isLeaderTab = isLeader;
    activePolls.forEach(poller => poller.syncRunState());
}

/** Test seam. */
export function isPollingVisible(): boolean {
    return isDocumentVisible;
}

/** Test seam. */
export function isPollingLeader(): boolean {
    return isLeaderTab;
}

export class Poller {
    // ReturnType handles the Node (NodeJS.Timeout) vs browser (number) type difference
    private timerId: ReturnType<typeof setTimeout> | null = null;
    private abortController: AbortController | null = null;
    private attemptCount = 0;
    private retryCount = 0;
    private customNextDelay?: number;
    private isRunning = false;
    private isPaused = false;
    private isPolling = false;

    constructor(private readonly _options: PollingOptions) { }

    get running(): boolean {
        return this.isRunning;
    }

    /** Called when a poller is first created or restarted; skips the initial request while the tab is hidden. */
    start(): void {
        // Sync before marking this poller running: it's already registered in activePolls, so a stale
        // hidden → visible sync would otherwise call onTabVisible() on it and fire an extra request on top
        // of the one start() schedules below. While not running, every sync hook is a no-op for it.
        this.teardown();
        syncPollingVisibility(isCurrentTabVisible());
        this.isRunning = true;

        if (!this.canRun()) {
            this.pause();
            return;
        }

        const startImmediately = this._options.startImmediately ?? true;
        if (startImmediately) {
            this.executePoll();
        } else {
            this.scheduleNextPoll();
        }
    }

    stop(): void {
        this.haltAndNotify('manual');
    }

    /** Pauses or resumes this poller to match the tab's current visibility and leadership. */
    syncRunState(): void {
        if (this.canRun()) {
            this.resume();
        } else {
            this.pause();
        }
    }

    /**
     * The tab became visible. A paused poller resumes with an immediate fetch; one that kept running
     * in a hidden leader tab refetches now too, so the user sees fresh data without a page refresh.
     */
    onTabVisible(): void {
        if (this.isPaused) {
            this.resume();
            return;
        }
        // A hidden leader poller was not paused; fetch immediately instead of waiting for its next scheduled poll.
        this.refresh();
    }

    /** Polls now instead of waiting out the pending timer, then continues on the normal schedule. */
    private refresh(): void {
        if (!this.isRunning || this.isPolling || !this._options.runInHiddenLeaderTab) return;
        // Cancel the pending timer first — executePoll re-arms one when it settles, so keeping the old
        // one would leave two timers running.
        clearTimeout(this.timerId ?? undefined);
        this.timerId = null;
        this.executePoll();
    }

    private canRun(): boolean {
        return isDocumentVisible || (isLeaderTab && !!this._options.runInHiddenLeaderTab);
    }

    /** Stops the pending timer, if any. A request already in flight is left to finish. */
    pause(): void {
        if (!this.isRunning || this.isPaused) return;
        this.isPaused = true;
        clearTimeout(this.timerId ?? undefined);
        this.timerId = null;
    }

    /** Resumes: an idle poller fetches immediately; one already mid-cycle re-arms normally when it settles. */
    resume(): void {
        if (!this.isRunning || !this.isPaused) return;
        this.isPaused = false;
        if (this.isPolling) return;
        this.executePoll();
    }

    private haltAndNotify(reason: StopReason): void {
        this.teardown();
        if (activePolls.get(this._options.key) === this) {
            activePolls.delete(this._options.key);
        }
        this._options.onStop?.(reason);
    }

    private teardown(): void {
        this.isRunning = false;
        this.attemptCount = 0;
        this.retryCount = 0;
        this.customNextDelay = undefined;
        this.isPaused = false;
        this.isPolling = false;
        clearTimeout(this.timerId ?? undefined);
        this.timerId = null;
        this.abortController?.abort();
        this.abortController = null;
    }

    private async executePoll(): Promise<void> {
        if (!this.isRunning || this.isPaused || this.isPolling) return;

        this.isPolling = true;
        this.abortController = new AbortController();
        this.customNextDelay = undefined;

        const ctx: PollingContext = {
            stop: () => this.stop(),
            setNextDelay: (_ms: number) => { this.customNextDelay = _ms; },
        };

        try {
            await this._options.pollingFn(ctx);

            // Re-check — stop() may have been called during the async pollingFn
            if (!this.isRunning) return;

            this.isPolling = false;
            this.retryCount = 0;
            this.attemptCount++;
            this.scheduleNextPoll();

        } catch (error) {
            if (!this.isRunning) return;
            this.isPolling = false;

            if (error instanceof DOMException && error.name === 'AbortError') return;

            this.retryCount++;
            if (this.retryCount > (this._options.maxRetries ?? 3)) {
                this.haltAndNotify('maxRetries');
                return;
            }

            this.scheduleNextPoll();
        }
    }

    private scheduleNextPoll(): void {
        if (!this.isRunning || this.isPaused) return;
        this.timerId = setTimeout(() => this.executePoll(), this.calculateDelay());
    }

    private calculateDelay(): number {
        if (this.customNextDelay !== undefined) {
            this.attemptCount = 0; // attemptCount reset on manual delay override
            return this.customNextDelay;
        }

        const { interval = 5000, strategy = 'fixed', maxDelay = 60000 } = this._options;

        let delay: number;
        switch (strategy) {
            case 'linear': delay = interval * (1 + this.attemptCount); break;
            case 'exponential': delay = interval * Math.pow(2, this.attemptCount); break;
            default: delay = interval;
        }

        delay = Math.min(delay, maxDelay);

        // Add jitter
        delay = delay * (0.8 + Math.random() * 0.4);

        return delay;
    }

    get options(): PollingOptions {
        return this._options;
    }
}

/** Starts polling. If a poller with the same key is already active, it's stopped first. */
export function startPolling(options: PollingOptions): Poller {
    activePolls.get(options.key)?.stop();

    const poller = new Poller(options);
    activePolls.set(options.key, poller);
    poller.start();

    return poller;
}

export function resumePolling(key: string): Poller | undefined {
    const existing = activePolls.get(key);
    if (!existing) return;

    const options = existing.options;
    // restart with same options but force immediate run
    return startPolling({
        ...options,
        startImmediately: true,
    });
}

export function stopPolling(key: string): void {
    activePolls.get(key)?.stop();
}

export function getPollingInstance(key: string): Poller | undefined {
    return activePolls.get(key);
}
