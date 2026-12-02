import { faro } from '@grafana/faro-web-sdk';
import { logFaroDebug } from '@/utils/faro/debug';
import { getFaroBaseContext, isFaroReady } from '@/utils/faro';

const isNestedRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

export const pushMetric = (metricName: string, value: number, type: string, context: Record<string, unknown> = {}) => {
  if (!isFaroReady()) return;

    const flatten = (obj: Record<string, unknown>, prefix = ''): Record<string, unknown> =>
      Object.entries(obj).reduce<Record<string, unknown>>((acc, [k, v]) => {
        const key = prefix ? `${prefix}.${k}` : k;
        if (isNestedRecord(v)) {
          Object.assign(acc, flatten(v, key));
        } else {
          acc[key] = v;
        }
        return acc;
      }, {});

    // Ensure all values are strings (Faro expects string context)
    const normalize = (obj: Record<string, unknown>): Record<string, string> =>
      Object.fromEntries(Object.entries(obj).map(([k, v]) => [k, String(v)]));
  
    // Merge everything with prefixed keys
    const mergedContext = normalize({
      ...flatten(getFaroBaseContext()),
      ...flatten(context),
    });
  

  try {
    logFaroDebug('pushMeasurement', {
      type: type || 'custom',
      values: { [metricName]: value },
      context: mergedContext,
      timestamp: Date.now().toString(),
    });

    faro.api.pushMeasurement({
      type: type || 'custom',
      values: { [metricName]: value },
      context: mergedContext,
      timestamp: Date.now().toString(),
    });
  } catch (err) {
    // eslint-disable-next-line no-console
    console.warn('[Faro] Failed to push metric:', err);
  }
};
