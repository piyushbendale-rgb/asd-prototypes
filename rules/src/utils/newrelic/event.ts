// TODO: Unused - no callers yet. Wire up events or remove.
import { logNewRelicDebug } from '@/utils/newrelic/debug';
import { getNewRelicBaseContext } from '@/utils/newrelic/context';
import { buildNewRelicAttributes } from '@/utils/newrelic/attributes';
import { getNewRelicAgent, isNewRelicReady } from '@/utils/newrelic/init';

// One event type for all console events, told apart by `eventName`: `SELECT * FROM ConsoleEvent FACET eventName`.
const CONSOLE_EVENT_TYPE = 'ConsoleEvent';

export const pushNewRelicEvent = (eventName: string, context: Record<string, unknown> = {}) => {
  if (!isNewRelicReady()) return;

  const attributes = buildNewRelicAttributes(getNewRelicBaseContext(), context, { eventName });

  try {
    logNewRelicDebug('recordCustomEvent', { eventType: CONSOLE_EVENT_TYPE, attributes });

    getNewRelicAgent()?.recordCustomEvent(CONSOLE_EVENT_TYPE, attributes);
  } catch (err) {
    // eslint-disable-next-line no-console
    console.warn('[NewRelic] Failed to push event:', err);
  }
};
