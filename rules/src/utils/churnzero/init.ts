import { pushChurnZero } from '@/utils/churnzero/push';
import { verifyChurnZero } from '@/utils/churnzero/verify';
import { getLocalStorageItem } from '@/utils/localStorage';

let churnZeroInitialized = false;

export const initChurnZero = (
  accountExternalId: string,
  contactExternalId: string,
) => {
  if (typeof window === 'undefined' || churnZeroInitialized) return;

  try {
    pushChurnZero(['setAppKey', process.env.NEXT_PUBLIC_CHURNZERO_APP_KEY as string]);
    pushChurnZero(['setContact', accountExternalId, contactExternalId]);
    churnZeroInitialized = true;

    // When debugging, print the connection details (app/account/contact/status)
    // to the console to confirm ChurnZero is wired up correctly.
    if (getLocalStorageItem('debug-churnzero') === true) verifyChurnZero();
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error initializing ChurnZero:', error);
  }
};

export const isChurnZeroReady = () => typeof window !== 'undefined' && churnZeroInitialized;

export const resetChurnZeroInitialized = () => {
  churnZeroInitialized = false;
};
