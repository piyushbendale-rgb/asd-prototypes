import { pushStructuredLog } from '@/utils/faro';
import { AxiosResponse, AxiosError } from '@/services/api/http/types';
import { logDevelopmentOnly, safeSanitizeUrlForFaro, safeSerializePayloadForFaro } from '@/utils/faro/masking';

const LOG_LABEL = '[FARO AUDIT]';

export const responseFaroAudit = {
    log: (response: AxiosResponse) => {
        try {
            const { config, status, statusText, data, headers } = response;

            if (config.method?.toUpperCase() === 'GET') return; // Skip logging for GET requests

            pushStructuredLog(
                '[RESPONSE AUDIT] API Response Audit Log',
                'INFO',
                'AUDIT_LOG',
                {
                    pageUrl: safeSanitizeUrlForFaro(window.location.href),
                    url: safeSanitizeUrlForFaro(config.url),
                    method: config.method?.toUpperCase(),
                    status,
                    statusText,
                    requestPayload: safeSerializePayloadForFaro(config?.data ?? {}, config.url),
                    responseBody: safeSerializePayloadForFaro(data ?? {}, config.url),
                    'x-request-id': headers['x-request-id'] ?? 'XXXXXXX'
                });
        } catch (error) {
            logDevelopmentOnly(`${LOG_LABEL} responseFaroAudit.log failed`, error);
        }
    },
};

export const responseErrorFaroAudit = {
    log: (error: AxiosError) => {
        try {
            const { status, code, message, response, config } = error;

            pushStructuredLog(
                '[RESPONSE ERROR AUDIT] API Response Audit Error Log',
                'ERROR',
                'AUDIT_ERROR_LOG',
                {
                    pageUrl: safeSanitizeUrlForFaro(window.location.href),
                    url: safeSanitizeUrlForFaro(config?.url),
                    method: config?.method?.toUpperCase(),
                    status,
                    statusText: response?.statusText,
                    code,
                    message,
                    requestPayload: safeSerializePayloadForFaro(config?.data ?? {}, config?.url),
                    responseBody: safeSerializePayloadForFaro(response?.data ?? {}, config?.url),
                    'x-request-id': response?.headers['x-request-id'] ?? 'XXXXXXX'
                });
        } catch (err) {
            logDevelopmentOnly(`${LOG_LABEL} responseErrorFaroAudit.log failed`, err);
        }
    },
};
