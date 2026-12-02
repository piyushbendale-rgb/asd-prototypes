import '@/utils/churnzero/types';
import { pushChurnZero } from '@/utils/churnzero/push';

// Prints ChurnZero connection details (app, account, contact, connection status)
// to the browser console via the SDK's verify(). Useful for confirming the
// integration is wired up. If the churnzero.js script hasn't finished loading
// yet, the command is queued and runs once it does.
export const verifyChurnZero = () => {
  if (typeof window === 'undefined') return;

  const cz = window.ChurnZero as unknown as { verify?: () => void } | undefined;
  if (typeof cz?.verify === 'function') {
    cz.verify();
    return;
  }
  pushChurnZero(['verify']);
};
