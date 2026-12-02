/**
 * Shapes a base context + call context into New Relic `customAttributes`.
 *
 * Unlike Faro, New Relic accepts numbers and booleans as attribute values, so only
 * objects/arrays are coerced to strings — everything else keeps its type and stays
 * queryable with numeric operators in NRQL.
 */
type UnknownRecord = Record<string, unknown>;
type AttributeValue = string | number | boolean;

const isNestedRecord = (value: unknown): value is UnknownRecord =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

const flatten = (obj: UnknownRecord, prefix = ''): UnknownRecord =>
  Object.entries(obj).reduce<UnknownRecord>((acc, [k, v]) => {
    const key = prefix ? `${prefix}.${k}` : k;
    if (isNestedRecord(v)) {
      Object.assign(acc, flatten(v, key));
    } else {
      acc[key] = v;
    }
    return acc;
  }, {});

const normalize = (obj: UnknownRecord): Record<string, AttributeValue> =>
  Object.fromEntries(
    Object.entries(obj)
      // Dropped rather than stringified: `String(undefined)` reaches New Relic as the
      // literal text "undefined", which is indistinguishable in NRQL from a real value.
      .filter(([, v]) => v !== undefined && v !== null)
      .map(([k, v]): [string, AttributeValue] => {
        if (typeof v === 'number' || typeof v === 'boolean' || typeof v === 'string') return [k, v];
        return [k, String(v)];
      })
  );

export const buildNewRelicAttributes = (baseContext: UnknownRecord, context: UnknownRecord, extra: UnknownRecord = {}) =>
  normalize({
    ...flatten(baseContext),
    ...flatten(context),
    ...extra,
  });
