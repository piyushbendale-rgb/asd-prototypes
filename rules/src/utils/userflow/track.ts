import Userflow from 'userflow.js';
import { logUserflowDebug } from '@/utils/userflow/debug';
import { isUserflowReady, onUserflowCallFailed, onUserflowCallSucceeded } from '@/utils/userflow';

export const trackUserFlowEvent = (
    event: string,
    attributes?: Record<string, any> | null,
    isUserOnlyEvent?: boolean
) => {
    if (!isUserflowReady()) return;

    try {
        logUserflowDebug('track', event, { ...(attributes || {}) }, { ...(isUserOnlyEvent ? { userOnly: true } : {}) });
        // Userflow.track() returns a Promise that rejects on its own rate limit (100 ops/min) or
        // transport failures. Left unhandled, that rejection reaches the global unhandledrejection
        // listener, which tracks it back to Userflow, causing an unbounded retry loop.
        Userflow.track(
            event,
            { ...(attributes || {}) },
            { ...(isUserOnlyEvent ? { userOnly: true } : {}) }
        ).then(onUserflowCallSucceeded, onUserflowCallFailed);
    } catch (error) {
        // eslint-disable-next-line no-console
        console.error('Error tracking Userflow event:', error);
    }
};
