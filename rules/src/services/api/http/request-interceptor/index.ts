import { authApiRequest } from '@/services/api/http/request-interceptor/auth-api';
import { coreApiRequest } from '@/services/api/http/request-interceptor/core-api';
import { sortQueryParamsRequest } from '@/services/api/http/request-interceptor/sort-query-params';
import { boostApiRequestAuthInterceptor } from '@/services/api/http/request-interceptor/boost-auth-api';
import { AxiosInstance, AxiosRequestHeaders, InternalAxiosRequestConfig } from '@/services/api/http/types';

export const requestInterceptor = (instance: AxiosInstance) => async (configuration: InternalAxiosRequestConfig<any>): Promise<InternalAxiosRequestConfig<any>> => {
    if (configuration.url) {
        //Credentials are included by default. Endpoints that must not send credentials
        //(e.g. cross-origin Search/Boost/ APIs) opt out via `skipIncludeCredentials`.
        if (!configuration.skipIncludeCredentials) {
            configuration.withCredentials = true;
        }

        if (!configuration.headers) {
            configuration.headers = {} as AxiosRequestHeaders;
        }

        sortQueryParamsRequest(configuration);
        authApiRequest(configuration);
        coreApiRequest(configuration);

        configuration = await boostApiRequestAuthInterceptor(configuration, instance);
    }

    // Todo: Need to add other conditional headers for apis
    return configuration;
};
