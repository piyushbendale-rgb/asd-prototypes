import { useEffect } from 'react';
import { syncPollingLeadership } from '@/utils/polling';
import { getLocalStorageItem } from '@/utils/localStorage';

const LEADER_LOCK_NAME = 'management-console-polling-leader';

// Logs election events when `debug-leader-tab` is enabled in localStorage.
// Example: localStorage.setItem('debug-leader-tab', 'true'), then reload the console tabs.
const logLeaderTabDebug = (action: string) => {
    if (getLocalStorageItem('debug-leader-tab') !== true) return;

    // eslint-disable-next-line no-console
    console.log('%c[LeaderTab]', 'color: #fff; background: #7c3aed; font-weight: bold; padding: 0 4px;', action);
};

/**
 * Elects one leader tab per browser using the Web Locks API. Every console tab requests the same
 * lock; the tab holding it is the leader and the rest wait in a FIFO queue. The leader keeps
 * opted-in pollers running while hidden (see syncPollingLeadership in utils/polling.ts).
 *
 * How the lock is released — two different paths:
 *
 * 1. Tab closed, reloaded, navigated to another URL, crashed or discarded (the document goes away):
 *    React cleanup does NOT run here. The browser itself aborts this tab's pending request and
 *    releases its held lock, then grants the lock to the next queued tab. No code is needed.
 *    Spec: "Whenever the unloading document cleanup steps run with a document, terminate remaining
 *    locks and requests with its agent." — https://w3c.github.io/web-locks/#termination
 *
 * 2. AuthenticatedLayout unmounts while the page stays alive: the useEffect cleanup below runs.
 *    This happens on every in-app navigation, because each page renders its own
 *    <AuthenticatedLayout> (there is no shared layout in _app), and in dev on Strict Mode's double
 *    mount and on hot reload. Aborting the signal resolves the held-lock promise (releasing the
 *    lock) or cancels a still-queued request, and the next mount requests again. Without this, the
 *    old mount would hold the lock for the life of the page and the new mount would queue behind
 *    its own tab. Side effect: if other tabs are queued, leadership passes to the next one when
 *    the leader navigates.
 *
 * Suspended / frozen tabs: the explainer leaves browsers two options — notify the page before
 * suspending it, or release its locks.
 * https://github.com/w3c/web-locks/blob/main/EXPLAINER.md#what-happens-if-a-tab-is-throttledsuspended
 * Chrome takes neither path for a leader that other tabs are waiting on: it does not freeze a page that
 * holds "a Web Lock … that blocks operations outside the group", so the leader keeps running.
 * https://developer.chrome.com/blog/freezing-on-energy-saver
 * A tab that is already frozen runs no JavaScript, so it cannot request the lock until the browser
 * wakes it (opening or peeking at the tab); it joins the queue then.
 */
export const useElectBrowserTabLeader = (): void => {
    useEffect(() => {
        if (!navigator.locks) {
            // Web Locks API is required for browser-tab leadership.
            // Unsupported browsers are outside the application's supported browser matrix.
            return;
        }

        const controller = new AbortController();
        let isLeader = false;

        logLeaderTabDebug('waiting for leadership');
        navigator.locks.request(LEADER_LOCK_NAME, { signal: controller.signal }, () => {
            isLeader = true;
            logLeaderTabDebug('became leader');
            syncPollingLeadership(true);
            // The lock is held until this promise settles: resolved on unmount (path 2 above), or
            // released by the browser when the tab goes away (path 1).
            return new Promise<void>((resolve) => {
                controller.signal.addEventListener('abort', () => resolve());
            });
        }).catch(() => {
            // AbortError: unmounted (path 2) while still queued, so the request was cancelled.
        });

        return () => {
            if (isLeader) logLeaderTabDebug('released leadership');
            controller.abort();
            syncPollingLeadership(false);
        };
    }, []);
};
