import { InternalAxiosRequestConfig } from 'axios';

const COALESCED_METHODS: string[] = ['get', 'head'];

const paramName = (pair: string): string => pair.split('=')[0];

// Orders GET/HEAD query params by name, so the same params in any order produce the same URL and
// therefore share one in-flight request (see request-coalescing). The raw `name=value` pairs are
// reordered, never decoded or re-encoded, so every value is sent exactly as it was built. The sort
// is stable, so repeated names (ids=a&ids=b) keep their order.
export function sortQueryParamsRequest(config: InternalAxiosRequestConfig<unknown>): void {
    if (!COALESCED_METHODS.includes(String(config.method).toLowerCase())) return;

    const queryStart = config.url?.indexOf('?') ?? -1;
    if (!config.url || queryStart === -1) return;

    const sortedPairs = config.url
        .slice(queryStart + 1)
        .split('&')
        .sort((pairA, pairB) => {
            const nameA = paramName(pairA);
            const nameB = paramName(pairB);

            if (nameA === nameB) return 0;
            return nameA < nameB ? -1 : 1;
        });

    config.url = `${config.url.slice(0, queryStart)}?${sortedPairs.join('&')}`;
}
