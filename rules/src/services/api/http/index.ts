// PROTOTYPE: modified from management-console@01ecf895d — the axios client (interceptors, auth,
// request coalescing) is replaced by an in-memory mock router so the prototype runs with no backend.
// Every service in src/services/api/** calls these functions unchanged; fixtures live in src/prototype/.
import { handleMockRequest } from '@/prototype/mock-api/router';
import { AxiosResponse, Data, DefaultHeaders, Params, RequestCustomConfig } from '@/services/api/http/types';

export const get = async (
    url: string,
    params?: Params,
    _headers?: DefaultHeaders,
    _requestCustomConfig?: RequestCustomConfig
): Promise<AxiosResponse> => handleMockRequest('GET', url, params);

export const post = async (
    url: string,
    data?: Data,
    params?: Params,
    _headers?: DefaultHeaders,
    _requestCustomConfig?: RequestCustomConfig
): Promise<AxiosResponse> => handleMockRequest('POST', url, params, data);

export const put = async (
    url: string,
    data?: Data,
    params?: Params,
    _headers?: DefaultHeaders,
    _requestCustomConfig?: RequestCustomConfig
): Promise<AxiosResponse> => handleMockRequest('PUT', url, params, data);

export const patch = async (
    url: string,
    data?: Data,
    params?: Params,
    _headers?: DefaultHeaders,
    _requestCustomConfig?: RequestCustomConfig
): Promise<AxiosResponse> => handleMockRequest('PATCH', url, params, data);

export const del = async (
    url: string,
    params?: Params,
    _headers?: DefaultHeaders,
    _requestCustomConfig?: RequestCustomConfig
): Promise<AxiosResponse> => handleMockRequest('DELETE', url, params);
