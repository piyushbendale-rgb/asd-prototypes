import { useRouter } from 'next/router';
import { useEventBus } from '@/hooks/useEventBus';

/**
 * Generic utility for synchronizing UI/application state
 * with URL query parameters using shallow routing.
 */
const useUrlQueryUpdate = () => {
    const router = useRouter();

    /**
     * Performs a shallow route with a new query object.
     */
    const applyQueryUpdate = (nextQuery: Record<string, any>) => {
        router.replace(
            {
                pathname: router.pathname,
                query: nextQuery,
            },
            undefined,
            { shallow: true }
        );
    };

    /**
     * Sets or replaces a single query parameter.
     */
    const setQueryParam = (key: string, value: string) => {
        if (![undefined, null, ''].includes(value)) {
            const params = new URLSearchParams(window.location.search);
            params.set(key, value);
            const nextQuery = Object.fromEntries(params.entries());
            applyQueryUpdate(nextQuery);
        }
    };

    /**
     * Removes one or more query parameters.
     */
    const removeQueryParams = (keys: string[]) => {
        const params = new URLSearchParams(window.location.search);

        keys.forEach(k => params.delete(k));

        const nextQuery = Object.fromEntries(params.entries());
        applyQueryUpdate(nextQuery);
    };

    /**
     * Event-based interface for external triggers.
     * - URL_QUERY_SET:    { key, value }
     * - URL_QUERY_REMOVE: string[]
     */
    useEventBus(
        ['URL_QUERY_SET', 'URL_QUERY_REMOVE'],
        (event, payload: any) => {
            if (event === 'URL_QUERY_SET') {
                const { key, value } = payload;
                setQueryParam(key, value);
            }

            if (event === 'URL_QUERY_REMOVE') {
                removeQueryParams(payload as string[]);
            }
        }
    );

    return;
};

export default useUrlQueryUpdate;
