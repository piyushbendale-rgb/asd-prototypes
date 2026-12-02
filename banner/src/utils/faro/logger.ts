import { logFaroDebug } from '@/utils/faro/debug';
import { faro, LogLevel } from '@grafana/faro-web-sdk';
import { isFaroReady, getFaroBaseContext } from '@/utils/faro';

const isNestedRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

export const pushStructuredLog = (
  message: string,
  level: keyof typeof LogLevel = 'INFO',
  category: string,
  context: Record<string, unknown> = {}
) => {
  if (!isFaroReady()) return;

  // Flatten nested objects into dot.notation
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
    category,
  });

  try {
    logFaroDebug('pushLog', {
      message,
      level,
      context: mergedContext,
      timestampOverwriteMs: Date.now(),
    });

    faro.api.pushLog(
      [message],
      {
        level: LogLevel[level],
        context: mergedContext,
        timestampOverwriteMs: Date.now(),
      }
    );
  } catch (err) {
    // eslint-disable-next-line no-console
    console.warn('[Faro] Failed to push log:', err);
  }
};
