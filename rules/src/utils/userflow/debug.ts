import { getLocalStorageItem } from '@/utils/localStorage';

// Logs a Userflow command to the console when the `debug-userflow` localStorage
// flag is set (run `localStorage.setItem('debug-userflow', 'true')` in the
// browser console). Lets events be verified locally without the Userflow UI.
export const logUserflowDebug = (action: string, ...args: Array<unknown>) => {
  if (typeof window === 'undefined') return;
  if (getLocalStorageItem('debug-userflow') !== true) return;

  // eslint-disable-next-line no-console
  console.log('%c[Userflow]', 'color: #fff; background: #0fb981; font-weight: bold; padding: 0 4px;', action, ...args);
};
