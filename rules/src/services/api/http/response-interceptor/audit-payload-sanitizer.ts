/**
 * Redaction for API request/response payloads before they leave the browser as audit logs.
 *
 * Provider-agnostic on purpose: the exclusion list is a single security policy and must not
 * be able to drift between the Faro and New Relic audit loggers.
 */
const AUDIT_DEFAULT_EXCLUDED_PROPERTIES = [
    'password',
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
    'newpassword',
];

const REDACTED_MASK = '[REDACTED]';

export const logDevelopmentOnly = (message: string, error: unknown) => {
    const logger = (globalThis as { ['console']?: { error?: (..._args: unknown[]) => void } })['console'];
    logger?.error?.(message, error);
};

const isObjectRecord = (value: unknown): value is Record<string, unknown> => {
    return typeof value === 'object' && value !== null && !Array.isArray(value);
};

const normalizeFieldName = (field: string): string => {
    return field.toLowerCase().replace(/[^a-z0-9]/g, '');
};

const parseJsonStringIfNeeded = (value: unknown): unknown => {
    if (typeof value !== 'string') {
        return value;
    }

    try {
        return JSON.parse(value);
    } catch {
        return value;
    }
};

const tryMaskStringifiedJson = (
    value: string,
    excludedFields: Set<string>,
): string => {
    try {
        const parsed = JSON.parse(value);
        if (typeof parsed === 'string') {
            return tryMaskStringifiedJson(parsed, excludedFields);
        }

        if (!isObjectRecord(parsed) && !Array.isArray(parsed)) {
            return value;
        }

        return JSON.stringify(maskFieldsDeep(parsed, excludedFields));
    } catch {
        return value;
    }
};

const maskFieldsDeep = (
    value: unknown,
    excludedFields: Set<string>,
): unknown => {
    if (Array.isArray(value)) {
        return value.map((item) => maskFieldsDeep(item, excludedFields));
    }

    if (!isObjectRecord(value)) {
        if (typeof value === 'string') {
            return tryMaskStringifiedJson(value, excludedFields);
        }

        return value;
    }

    return Object.entries(value).reduce<Record<string, unknown>>((accumulator, [key, nestedValue]) => {
        if (excludedFields.has(normalizeFieldName(key))) {
            accumulator[key] = REDACTED_MASK;
            return accumulator;
        }

        accumulator[key] = maskFieldsDeep(nestedValue, excludedFields);
        return accumulator;
    }, {});
};

export const safeSerializeAuditPayload = (
    payload: unknown,
    logLabel: string,
) => {
    try {
        const parsedPayload = parseJsonStringIfNeeded(payload);
        const fieldsToExclude = new Set(AUDIT_DEFAULT_EXCLUDED_PROPERTIES.map((field) => normalizeFieldName(field)));

        return JSON.stringify(
            maskFieldsDeep(parsedPayload, fieldsToExclude),
        );
    } catch (error) {
        logDevelopmentOnly(`${logLabel} Failed to sanitize/serialize payload`, error);
        return '{}';
    }
};
