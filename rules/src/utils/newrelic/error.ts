import { logNewRelicDebug } from '@/utils/newrelic/debug';
import { getNewRelicBaseContext } from '@/utils/newrelic/context';
import { buildNewRelicAttributes } from '@/utils/newrelic/attributes';
import { getNewRelicAgent, isNewRelicReady } from '@/utils/newrelic/init';

export type NewRelicExceptionContext = {
    category: string;
    message: string;
    componentStack?: string | null;
    digest?: string | null;
    stack?: string | null;
};

const toError = (error: unknown): Error => {
    if (error instanceof Error) return error;
    if (typeof error === 'string') return new Error(error);

    try {
        return new Error(JSON.stringify(error));
    } catch {
        return new Error(String(error));
    }
};

/**
 * Push an error to New Relic using the native noticeError API.
 * This is the recommended way for exception logging.
 */
export const pushNewRelicExceptionLog = (error: unknown, context: NewRelicExceptionContext) => {
    if (!isNewRelicReady()) return;

    const customAttributes = buildNewRelicAttributes(getNewRelicBaseContext(), context);

    try {
        logNewRelicDebug('noticeError', { error, customAttributes });

        getNewRelicAgent()?.noticeError(toError(error), customAttributes);
    } catch (err) {
        // eslint-disable-next-line no-console
        console.warn('[NewRelic] Failed to push error:', err);
    }
};
