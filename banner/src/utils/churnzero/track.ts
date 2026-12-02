import { pushChurnZero } from '@/utils/churnzero/push';
import { isChurnZeroReady } from '@/utils/churnzero/init';

export const trackChurnZeroEvent = (
  event: string,
) => {
  if (!isChurnZeroReady()) return;

  try {
    // ChurnZero signature: trackEvent(eventName, description, quantity, customFields)
    pushChurnZero(['trackEvent', event]);
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error tracking ChurnZero event:', error);
  }
};
