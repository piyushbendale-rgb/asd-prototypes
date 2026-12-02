import { faro } from '@grafana/faro-web-sdk';
import { logFaroDebug } from '@/utils/faro/debug';
import { isFaroReady, getFaroBaseContext } from '@/utils/faro';

export type ExceptionContext = {
    category: string;
    message: string;
    componentStack?: string | null;
    digest?: string | null;
    stack?: string | null;
};

/**
 * Push an error to Faro using the native pushError API.
 * This is the recommended way for exception logging.
 */
export const pushExceptionLog = (error: unknown, context: ExceptionContext) => {
    if (!isFaroReady()) return;

    const mergedContext = { ...getFaroBaseContext(), ...context };

    const normalizedContext: Record<string, string> = Object.fromEntries(
        Object.entries(mergedContext).map(([k, v]) => [k, String(v)])
    );

    try {
        logFaroDebug('pushError', {
            error,
            context: normalizedContext,
            timestampOverwriteMs: Date.now(),
        });

        if (error instanceof Error) {
            // Native Error object
            faro.api.pushError(error, { context: normalizedContext, timestampOverwriteMs: Date.now() });
        } else if (typeof error === 'string') {
            // Wrap string into Error
            faro.api.pushError(new Error(error), { context: normalizedContext, timestampOverwriteMs: Date.now() });
        } else {
            // Fallback: stringify unknown
            faro.api.pushError(new Error(JSON.stringify(error)), { context: normalizedContext, timestampOverwriteMs: Date.now() });
        }

    } catch (err) {
        // eslint-disable-next-line no-console
        console.warn('[Faro] Failed to push error:', err);
    }
};
