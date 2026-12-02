import { AxiosError, AxiosResponse, AxiosInstance, ErrorHandler } from '@/services/api/http/types';
import { handleBoostApiAudience401Error } from '@/services/api/http/response-interceptor/boost-auth-api';
import { responseFaroAudit, responseErrorFaroAudit } from '@/services/api/http/response-interceptor/response-faro-audit';
import { handleAuthApiAudience401Error, handleAuthApiAudience403Error } from '@/services/api/http/response-interceptor/auth-api';
import { responseUserflowAudit, responseErrorUserflowAudit } from '@/services/api/http/response-interceptor/response-userflow-audit';
import { responseChurnZeroAudit, responseErrorChurnZeroAudit } from '@/services/api/http/response-interceptor/response-churnzero-audit';
import { /*responseNewRelicAudit,*/ responseErrorNewRelicAudit } from '@/services/api/http/response-interceptor/response-newrelic-audit';

const handlers: ErrorHandler[] = [
    handleAuthApiAudience401Error,
    handleAuthApiAudience403Error,
    handleBoostApiAudience401Error
    // future handlers go here
];

export const responseInterceptor = (response: AxiosResponse) => {
    responseFaroAudit.log(response);
    //TODO: Evaluate later if success audit information logging can be done at New Relic based on features available.
    //responseNewRelicAudit.log(response);
    responseUserflowAudit.handle(response);
    responseChurnZeroAudit.handle(response);
    return response;
};

export const responseErrorInterceptor = (instance: AxiosInstance) => async (error: AxiosError) => {
    responseErrorFaroAudit.log(error);
    responseErrorNewRelicAudit.log(error);
    responseErrorUserflowAudit.handle(error);
    responseErrorChurnZeroAudit.handle(error);

    for (const handler of handlers) {
        try {
            return await handler(error, instance);
        } catch {
            // if handler didn’t apply, move to next
            continue;
        }
    }
    return Promise.reject(error); // none handled it
};
