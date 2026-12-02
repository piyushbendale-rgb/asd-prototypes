import { pushNewRelicLog } from '@/utils/newrelic';
import { AxiosResponse, AxiosError } from '@/services/api/http/types';
import { logDevelopmentOnly, safeSanitizeUrlForNewRelic, safeSerializePayloadForNewRelic } from '@/utils/newrelic/masking';

const LOG_LABEL = '[NEWRELIC AUDIT]';

export const responseNewRelicAudit = {
    log: (response: AxiosResponse) => {
        try {
            const { config, status, statusText, data, headers } = response;

            if (config.method?.toUpperCase() === 'GET') return; // Skip logging for GET requests

            pushNewRelicLog(
                '[RESPONSE AUDIT] API Response Audit Log',
                'INFO',
                'AUDIT_LOG',
                {
                    // Not `pageUrl`: the agent overwrites that attribute with the URL of the last full page load.
                    consolePageUrl: `${window.location.origin}${window.location.pathname}`,
                    url: safeSanitizeUrlForNewRelic(config.url),
                    method: config.method?.toUpperCase(),
                    status,
                    statusText,
                    requestPayload: safeSerializePayloadForNewRelic(config?.data ?? {}),
                    responseBody: safeSerializePayloadForNewRelic(data ?? {}),
                    'x-request-id': headers['x-request-id'] ?? 'XXXXXXX'
                });
        } catch (error) {
            logDevelopmentOnly(`${LOG_LABEL} responseNewRelicAudit.log failed`, error);
        }
    },
};

export const responseErrorNewRelicAudit = {
    log: (error: AxiosError) => {
        try {
            const { status, code, message, response, config } = error;

            pushNewRelicLog(
                '[RESPONSE ERROR AUDIT] API Response Audit Error Log',
                'ERROR',
                'AUDIT_ERROR_LOG',
                {
                    // Not `pageUrl`: the agent overwrites that attribute with the URL of the last full page load.
                    consolePageUrl: `${window.location.origin}${window.location.pathname}`,
                    url: safeSanitizeUrlForNewRelic(config?.url),
                    method: config?.method?.toUpperCase(),
                    status,
                    statusText: response?.statusText,
                    code,
                    message,
                    requestPayload: safeSerializePayloadForNewRelic(config?.data ?? {}),
                    responseBody: safeSerializePayloadForNewRelic(response?.data ?? {}),
                    'x-request-id': response?.headers['x-request-id'] ?? 'XXXXXXX'
                });
        } catch (err) {
            logDevelopmentOnly(`${LOG_LABEL} responseErrorNewRelicAudit.log failed`, err);
        }
    },
};
