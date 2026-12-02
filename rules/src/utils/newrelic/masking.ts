// Faro's field list, redacted rather than hashed. Imports nothing from '@/utils/newrelic': init.ts imports this.
const NEW_RELIC_REDACTED_PROPERTIES = [
  'password',
  'newpassword',
  'accesstoken',
  'accesstokensecret',
  'tokensecret',
  'refreshtoken',
  'tokentype',
  'token',
  'idtoken',
  'authorization',
  'cookie',
  'set-cookie',
  'clientsecret',
  'consumerkey',
  'consumer_key',
  'oauthconsumerkey',
  'oauth_consumer_key',
  'consumersecret',
  'consumer_secret',
  'access_token',
  'access_token_secret',
  'refresh_token',
  'token_type',
  'id_token',
  'interserviceauthhash',
  'inter_service_auth_hash',
  'appkey',
  'secretkey',
  'shopifyelevatedtoken',
  'authtoken',
  // Boost API session header
  'authenticationtoken',
  // Shopify storefront token kept in store configurations
  'storefronttoken',
  'username',
  'newusername',
  // MFA
  'otp',
  'sessioncode',
  'execution',
  'tabid',
  'kcstate',
  'mfastate',
  'clientid',
  // Shopify OAuth callback params. `code` stays: it is also a product SKU and a Magento store code.
  'state',
  'hmac',
  'session',
  // Personal details. `name` and `subdivision` stay: they label campaigns, sites and geo-targeting.
  'email',
  'firstname',
  'lastname',
  'companyname',
  'phonenumber',
  'addressline1',
  'addressline2',
  'city',
  'postalcode',
  // Audit fields holding the acting user's email or name.
  'createdby',
  'updatedby',
  'validationrequestedby',
];

const REDACTED_MASK = '[REDACTED]';

const normalizeFieldName = (field: string): string => field.toLowerCase().replace(/[^a-z0-9]/g, '');

const REDACTED_FIELDS = new Set(NEW_RELIC_REDACTED_PROPERTIES.map(normalizeFieldName));

const isRedactedField = (field: string) => REDACTED_FIELDS.has(normalizeFieldName(field));

export const logDevelopmentOnly = (message: string, error: unknown) => {
  const logger = (globalThis as { ['console']?: { error?: (..._args: unknown[]) => void } })['console'];
  logger?.error?.(message, error);
};

const isObjectRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

// Plain text such as "100% cotton, size=M" is not valid percent-encoding; throwing here would blank the whole payload.
const safeDecodeUriComponent = (value: string): string => {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
};

const maskParameters = (parameters: string): string =>
  parameters
    .split('&')
    .map((pair) => {
      const [key] = pair.split('=', 1);
      return pair.includes('=') && isRedactedField(safeDecodeUriComponent(key)) ? `${key}=${REDACTED_MASK}` : pair;
    })
    .join('&');

const maskFieldsDeep = (value: unknown): unknown => {
  if (Array.isArray(value)) return value.map(maskFieldsDeep);

  // A string may be a serialised body, possibly serialised twice; otherwise it is treated as form-encoded.
  if (typeof value === 'string') {
    try {
      const parsed: unknown = JSON.parse(value);
      const isEncodedPayload = (typeof parsed === 'object' && parsed !== null) || typeof parsed === 'string';
      return isEncodedPayload ? JSON.stringify(maskFieldsDeep(parsed)) : value;
    } catch {
      return maskParameters(value);
    }
  }

  if (!isObjectRecord(value)) return value;

  return Object.fromEntries(Object.entries(value).map(([key, nested]) => [key, isRedactedField(key) ? REDACTED_MASK : maskFieldsDeep(nested)]));
};

// On failure the payload is replaced, never sent unmasked.
export const safeSerializePayloadForNewRelic = (payload: unknown): string => {
  try {
    const masked = maskFieldsDeep(payload);
    return typeof masked === 'string' ? masked : JSON.stringify(masked);
  } catch (error) {
    logDevelopmentOnly('[NEWRELIC MASKING] Failed to sanitize payload', error);
    return '{}';
  }
};

// Only the query string and fragment are masked; on failure the URL is cut back to its path.
export const safeSanitizeUrlForNewRelic = (url: string | undefined): string | undefined => {
  try {
    return url?.replace(/([?#])([^?#]*)/g, (_match, marker: string, pairs: string) => `${marker}${maskParameters(pairs)}`);
  } catch (error) {
    logDevelopmentOnly('[NEWRELIC MASKING] Failed to sanitize url', error);
    return url?.split(/[?#]/)[0];
  }
};

// `firstName`, `first_name` and `FIRST-NAME` all match `firstname`.
const FIELD_NAME_PATTERN = Array.from(REDACTED_FIELDS)
  .map((field) => field.split('').join('[-_]?'))
  .join('|');

// Applied by the agent to each string value it sends, its own captures included. Attribute names are never matched.
export const NEW_RELIC_OBFUSCATE_RULES = [
  // "field":"value", plain or escaped inside another JSON string. `\2` is the backslash run before every quote at
  // that depth: the value ends at a quote preceded by that run, so a quote escaped inside the value does not end it.
  {
    regex: new RegExp(String.raw`((\\*)"(?:${FIELD_NAME_PATTERN})\2"\s*:\s*\2")(?:[^"\\]|\\+(?![\\"])|\2\\(?:\2\\\2\\)*\2")*`, 'gi'),
    replacement: `$1${REDACTED_MASK}`,
  },
  // "field":123 -- numbers, booleans and null.
  {
    regex: new RegExp(String.raw`(\\*"(?:${FIELD_NAME_PATTERN})\\*"\s*:\s*)(?![\\"{[])[^,}\]\s\\"]+`, 'gi'),
    replacement: `$1${REDACTED_MASK}`,
  },
  // "field":[...] and "field":{...}, one level of nesting deep. Not string-aware: a bracket inside a string ends it early.
  {
    regex: new RegExp(String.raw`(\\*"(?:${FIELD_NAME_PATTERN})\\*"\s*:\s*)(?:\[(?:[^[\]]|\[[^[\]]*\]?)*\]?|\{(?:[^{}]|\{[^{}]*\}?)*\}?)`, 'gi'),
    replacement: `$1${REDACTED_MASK}`,
  },
  // field=value in a query string or form-encoded text.
  {
    regex: new RegExp(String.raw`(^|[?&#\s"'{,;])(${FIELD_NAME_PATTERN})=[^&#\s"'\\]*`, 'gi'),
    replacement: `$1$2=${REDACTED_MASK}`,
  },
  // Email addresses anywhere. Bounded, and starting only after a non-email character, so a long token stays linear.
  {
    regex: /(^|[^A-Z0-9._%+-])[A-Z0-9._%+-]{1,64}@[A-Z0-9-]{1,63}(?:\.[A-Z0-9-]{1,63})*\.[A-Z]{2,24}/gi,
    replacement: `$1${REDACTED_MASK}`,
  },
];
