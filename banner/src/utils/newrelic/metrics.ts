// TODO: Unused - no callers yet. Wire up custom metrics or remove.
import { logNewRelicDebug } from '@/utils/newrelic/debug';
import { getNewRelicBaseContext } from '@/utils/newrelic/context';
import { buildNewRelicAttributes } from '@/utils/newrelic/attributes';
import { getNewRelicAgent, isNewRelicReady } from '@/utils/newrelic/init';

const CONSOLE_METRIC_TYPE = 'ConsoleMetric';

export const pushNewRelicMetric = (metricName: string, value: number, type: string, context: Record<string, unknown> = {}) => {
  if (!isNewRelicReady()) return;

  const attributes = buildNewRelicAttributes(getNewRelicBaseContext(), context, {
    metricName,
    value,
    type: type || 'custom',
  });

  try {
    logNewRelicDebug('recordCustomEvent', { eventType: CONSOLE_METRIC_TYPE, attributes });
    getNewRelicAgent()?.recordCustomEvent(CONSOLE_METRIC_TYPE, attributes);
  } catch (err) {
    // eslint-disable-next-line no-console
    console.warn('[NewRelic] Failed to push metric:', err);
  }
};
