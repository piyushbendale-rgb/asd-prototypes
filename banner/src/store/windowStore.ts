import { emitEvent } from '@/hooks/useEventBus';
import { getLocalStorageItem } from '@/utils/localStorage';
import OriginalWindowStateType from '@/store/windowStateType';

type WindowAppState = Partial<OriginalWindowStateType>;
const isWindowObjectAvailable = typeof window !== 'undefined';

// Initialize appState in browser
if (isWindowObjectAvailable && !window.appState) {
  window.appState = {};
}

// Extend global window interface
declare global {
  export interface Window {
    appState: WindowAppState;
  }
}

export type WindowStateType = OriginalWindowStateType;

// Common logger function
const logWindowState = <K extends keyof WindowStateType>(
  action: 'GET' | 'SET' | 'DELETE',
  key: K,
  value?: WindowStateType[K] | null
) => {
  if (getLocalStorageItem('windowStoreLogging') !== true) return;

  const labelStyle = 'color: white; background: #4A90E2; font-weight: bold;';
  const keyStyle = 'color: #f00f0f; font-weight: bold;';

  // eslint-disable-next-line no-console
  console.log(`%c[WindowState]%c ${action} %c${String(key)}%c →`, labelStyle, '', keyStyle, '', value);
};

/**
 * Sets a value in window-scoped state
 * @param key string identifier
 * @param value typed value to store
 */
export const setWindowItem = <K extends keyof OriginalWindowStateType>(key: K, value: OriginalWindowStateType[K]): void => {
  if (!isWindowObjectAvailable) return;
  logWindowState('SET', key, value);
  window.appState[key] = value;
  emitEvent(`${key}_changed`);
};

/**
 * Gets a typed value from window-scoped state
 * Returns null if key not found or not in browser
 * @param key string identifier
 * @returns typed value or null
 */
export const getWindowItem = <K extends keyof OriginalWindowStateType>(key: K): OriginalWindowStateType[K] | null => {
  if (!isWindowObjectAvailable) return null;
  const value = (window.appState[key] ?? null) as OriginalWindowStateType[K] | null;
  logWindowState('GET', key, value);
  return value;
};

export const deleteWindowItem = <K extends keyof OriginalWindowStateType>(key: K): void => {
  if (!isWindowObjectAvailable) return;
  logWindowState('DELETE', key);
  delete window.appState[key];
};
