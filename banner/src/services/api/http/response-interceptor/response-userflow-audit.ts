import { trackUserFlowEvent } from '@/utils/userflow';
import { AxiosError, AxiosResponse } from '@/services/api/http/types';
import userFlowTrackerConfig from '@/services/api/http/response-interceptor/userflow-tracking-config.csv';

const USERFLOW_DEFAULT_EXCLUDED_PROPERTIES = [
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

const logUserflowFailure = (message: string, error: unknown) => {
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

const sanitizePayloadForUserflow = (payload: unknown): unknown => {
    try {
        const parsedPayload = parseJsonStringIfNeeded(payload);
        const fieldsToExclude = new Set(USERFLOW_DEFAULT_EXCLUDED_PROPERTIES.map((field) => normalizeFieldName(field)));

        return maskFieldsDeep(parsedPayload, fieldsToExclude);
    } catch (error) {
        logUserflowFailure('[USERFLOW AUDIT] Failed to sanitize payload', error);
        return {};
    }
};

const safeSerializePayloadForUserflow = (payload: unknown): string => {
    try {
        return JSON.stringify(sanitizePayloadForUserflow(payload));
    } catch (error) {
        logUserflowFailure('[USERFLOW AUDIT] Failed to serialize payload', error);
        return '{}';
    }
};

const userflowTrackerMap = userFlowTrackerConfig.reduce((
    acc: Record<string, Array<{ apiUrl: string, eventName: string, attributesToBeSent: boolean, isUserOnlyEvent: boolean }>>,
    row: Array<string | boolean | number | null>
) => {
    const pageUrl = row[0] as string;
    const apiUrl = row[1] as string;
    const httpMethod = row[2] as string;
    const isError = row[3] as boolean;
    const eventName = row[4] as string;
    const attributesToBeSent = row[5] as boolean;
    const isUserOnlyEvent = row[6] as boolean;

    const key = `${pageUrl}|${httpMethod}|${isError}`;

    if (!acc[key]) acc[key] = [];

    acc[key].push({
        apiUrl,
        eventName,
        attributesToBeSent,
        isUserOnlyEvent
    });

    return acc;
}, {} as Record<string, Array<{ apiUrl: string, eventName: string, attributesToBeSent: boolean, isUserOnlyEvent: boolean }>>);

export const responseUserflowAudit = {
    handle: (response: AxiosResponse) => {
        try {
            const { config, headers } = response;

            if (config.method?.toUpperCase() === 'GET') return; // Skip logging for GET requests

            const pageUrl = window.location.pathname;
            const httpMethod = config.method?.toUpperCase()!;
            const isError = false;
            const key = `${pageUrl}|${httpMethod}|${isError}`;

            const matches = userflowTrackerMap[key];
            if (!matches) return;

            const match = matches.find((row) => config.url?.includes(row.apiUrl));
            if (!match) return;

            const attributesObject = match.attributesToBeSent
                ? {
                    payload: sanitizePayloadForUserflow(config.data),
                    'x-request-id': headers['x-request-id'] || 'XXXXXXX'
                }
                : {
                    'x-request-id': headers['x-request-id'] || 'XXXXXXX'
                };

            trackUserFlowEvent(match.eventName, attributesObject, match.isUserOnlyEvent);
        } catch (error) {
            logUserflowFailure('[USERFLOW AUDIT] responseUserflowAudit.handle failed', error);
        }
    }
};

export const responseErrorUserflowAudit = {
    handle: (error: AxiosError) => {
        try {
            const { response, status, code, message, config } = error;

            const pageUrl = window.location.pathname;
            const httpMethod = config?.method?.toUpperCase()!;
            const isError = true;
            const key = `${pageUrl}|${httpMethod}|${isError}`;

            const matches = userflowTrackerMap[key];
            if (!matches) return;

            const match = matches.find((row) => config?.url?.includes(row.apiUrl));
            if (!match) return;

            const serializedResponseData = safeSerializePayloadForUserflow(response?.data ?? {}).slice(0, 5000);
            const attributesObject = match.attributesToBeSent
                ? {
                    pageUrl: window.location.href,
                    url: config?.url,
                    method: config?.method?.toUpperCase(),
                    payload: sanitizePayloadForUserflow(config?.data ?? {}),
                    code,
                    status,
                    statusText: response?.statusText,
                    message,
                    data: serializedResponseData,
                    'x-request-id': response?.headers['x-request-id'] ?? 'XXXXXXX'
                }
                : {
                    pageUrl: window.location.href,
                    url: config?.url,
                    method: config?.method?.toUpperCase(),
                    code,
                    status,
                    statusText: response?.statusText,
                    message,
                    data: serializedResponseData,
                    'x-request-id': response?.headers['x-request-id'] ?? 'XXXXXXX'
                };
            trackUserFlowEvent(match.eventName, attributesObject, match.isUserOnlyEvent);
        } catch (err) {
            logUserflowFailure('[USERFLOW AUDIT] responseErrorUserflowAudit.handle failed', err);
        }
    }
};
