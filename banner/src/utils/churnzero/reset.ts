import { pushChurnZero } from '@/utils/churnzero/push';
import { isChurnZeroReady, resetChurnZeroInitialized } from '@/utils/churnzero/init';

export const resetChurnZero = async () => {
  if (!isChurnZeroReady()) return;

  try {
    pushChurnZero(['trackEvent', 'Churnzero Reset Session', '', 1, {}]);
    pushChurnZero(['stop']);
    resetChurnZeroInitialized();
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error resetting ChurnZero:', error);
  }
};
