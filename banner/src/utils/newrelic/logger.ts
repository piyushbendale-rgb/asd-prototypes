import { LogLevel } from '@/utils/newrelic/types';
import { logNewRelicDebug } from '@/utils/newrelic/debug';
import { getNewRelicBaseContext } from '@/utils/newrelic/context';
import { buildNewRelicAttributes } from '@/utils/newrelic/attributes';
import { getNewRelicAgent, isNewRelicReady } from '@/utils/newrelic/init';

export const pushNewRelicLog = (
  message: string,
  level: LogLevel,
  category: string,
  context: Record<string, unknown> = {}
) => {
  if (!isNewRelicReady()) return;

  const customAttributes = buildNewRelicAttributes(getNewRelicBaseContext(), context, { category });

  try {
    logNewRelicDebug('log', { message, level, customAttributes });

    getNewRelicAgent()?.log(message, { level, customAttributes });
  } catch (err) {
    // eslint-disable-next-line no-console
    console.warn('[NewRelic] Failed to push log:', err);
  }
};
