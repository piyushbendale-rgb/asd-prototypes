import { AxiosResponse as OriginalAxiosResponse, AxiosError as OriginalAxiosError, AxiosInstance as OriginalAxiosInstance, InternalAxiosRequestConfig as originalInternalAxiosRequestConfig, AxiosRequestHeaders as originalAxiosRequestHeaders } from 'axios';

//Allows service endpoints to opt out of sending credentials on a per-request basis.
//`InternalAxiosRequestConfig` extends `AxiosRequestConfig`, so the request interceptor sees this too.
//`skipCoalescing` opts a GET or HEAD request out of sharing an identical in-flight request (see request-coalescing).
declare module 'axios' {
    // eslint-disable-next-line no-unused-vars
    interface AxiosRequestConfig {
        skipIncludeCredentials?: boolean;
        skipCoalescing?: boolean;
    }
}

//TODO: to cleanup below types (DefaultHeaders, Params, Data) based on T? explore
export type DefaultHeaders = {
    [key: string]: string | boolean | number;
}

export type Params = {
    [key: string]: string | boolean | number | null;
}

export type Data = {
    [key: string]: null | string | number | boolean | Object | Array<string | number | boolean | Object>;
} | Array<string | number | boolean | Object> | FormData;

export type DefaultResponse = {
}

//Per-call overrides forwarded from the public get/post/put/patch/del wrappers into the axios config.
export type RequestCustomConfig = {
    skipIncludeCredentials?: boolean;
    skipCoalescing?: boolean;
}

export type AxiosResponse<T = any> = OriginalAxiosResponse<T>;
export type AxiosError<T = any> = OriginalAxiosError<T>;
export type AxiosInstance = OriginalAxiosInstance;
export type InternalAxiosRequestConfig<T> = originalInternalAxiosRequestConfig<T>;
export type AxiosRequestHeaders = originalAxiosRequestHeaders;

export type ErrorHandler = (_error: AxiosError, _instance: AxiosInstance) => Promise<any> | any;
