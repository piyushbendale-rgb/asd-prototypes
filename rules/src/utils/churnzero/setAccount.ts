import { pushChurnZero } from '@/utils/churnzero/push';
import { isChurnZeroReady } from '@/utils/churnzero/init';

export const setChurnZeroAccount = (
  accountData: Record<string, string | number | Array<string>>
) => {
  if (!isChurnZeroReady()) return;

  try {
    pushChurnZero(['setAttribute', 'account', accountData]);
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error setting ChurnZero account attributes:', error);
  }
};
