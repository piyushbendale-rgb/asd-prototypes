import '@/utils/churnzero/types';
import { getLocalStorageItem } from '@/utils/localStorage';

const REDACTED_MASK = '[REDACTED]';

const maskCommandForDebug = (command: Array<unknown>): Array<unknown> => {
  const [action, ...rest] = command;

  if (action === 'setContact') {
    return [action, REDACTED_MASK, REDACTED_MASK];
  }

  if (action === 'setAttribute' && rest[0] === 'account') {
    return [action, rest[0], REDACTED_MASK];
  }

  return command;
};

// Pushes a command onto the ChurnZero queue. When the `debug-churnzero`
// localStorage flag is set (run `localStorage.setItem('debug-churnzero', 'true')`
// in the browser console), the command is also logged to the console so events
// can be verified locally without the ChurnZero dashboard.
export const pushChurnZero = (command: Array<unknown>) => {
  if (typeof window === 'undefined') return;

  if (getLocalStorageItem('debug-churnzero') === true) {
    const safeCommand = maskCommandForDebug(command);
    // eslint-disable-next-line no-console
    console.log('%c[ChurnZero]', 'color: #fff; background: #6c5ce7; font-weight: bold; padding: 0 4px;', ...safeCommand);
  }

  const cz = (window as any).ChurnZero;
  if (Array.isArray(cz)) cz.push(command);
  else if (cz && typeof cz.push === 'function') cz.push(command);
  else (window as any).ChurnZero = [command];
};
