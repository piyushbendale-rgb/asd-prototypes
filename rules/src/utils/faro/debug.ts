import { getLocalStorageItem } from '@/utils/localStorage';

// Logs Faro payloads when `debug-farologs` is enabled in localStorage.
// Example: localStorage.setItem('debug-farologs', 'true')
export const logFaroDebug = (action: string, ...args: Array<unknown>) => {
    if (typeof window === 'undefined') return;
    if (getLocalStorageItem('debug-farologs') !== true) return;

    // eslint-disable-next-line no-console
    console.log('%c[Faro]', 'color: #fff; background: #2d7ff9; font-weight: bold; padding: 0 4px;', action, ...args);
};
