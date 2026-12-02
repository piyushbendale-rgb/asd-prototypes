import { getLocalStorageItem } from '@/utils/localStorage';

// Logs New Relic payloads when `debug-newreliclogs` is enabled in localStorage.
// Example: localStorage.setItem('debug-newreliclogs', 'true')
export const logNewRelicDebug = (action: string, ...args: Array<unknown>) => {
    if (typeof window === 'undefined') return;
    if (getLocalStorageItem('debug-newreliclogs') !== true) return;

    // eslint-disable-next-line no-console
    console.log('%c[NewRelic]', 'color: #fff; background: #00ac69; font-weight: bold; padding: 0 4px;', action, ...args);
};
