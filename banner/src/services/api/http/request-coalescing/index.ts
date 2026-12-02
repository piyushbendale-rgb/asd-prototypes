import { AxiosAdapter, AxiosError, AxiosHeaders } from 'axios';
import { AxiosResponse, InternalAxiosRequestConfig } from '@/services/api/http/types';

// Request coalescing: while a GET or HEAD is in flight, an identical request joins it instead of
// making a second network call. The first caller (the primary) sends the request; later callers
// (coalesced) wait on the same Promise, and every caller receives its own copy of the result.
// This is an adapter rather than an interceptor because only an adapter can return a request that
// is already running.

type RequestConfig = InternalAxiosRequestConfig<unknown>;
type CallerRole = 'primary' | 'coalesced';

const COALESCED_METHODS: string[] = ['get', 'head'];

// A stream can be read only once, and a Document or FormData cannot be structured-cloned, so a
// coalesced caller could not get its own copy. Defensive: no request in the app uses these today.
const UNSHAREABLE_RESPONSE_TYPES: string[] = ['stream', 'document', 'formdata'];

// Request key → the in-flight request's Promise. An entry lives only until its request settles.
const inFlightRequests = new Map<string, Promise<AxiosResponse>>();

// Callers already waiting on an older request still get its result; only new requests stop joining it.
const clearInFlightRequests = () => inFlightRequests.clear();

const isCoalescedMethod = (config: RequestConfig): boolean =>
    COALESCED_METHODS.includes(String(config.method).toLowerCase());

// Only in the browser, because the server instance is shared across users. Never for a request that
// can be cancelled, because cancelling the primary would also cancel every coalesced caller.
const shouldCoalesce = (config: RequestConfig): boolean =>
    typeof window !== 'undefined'
    && isCoalescedMethod(config)
    && !config.skipCoalescing
    && !config.signal
    && !config.cancelToken
    && !UNSHAREABLE_RESPONSE_TYPES.includes(String(config.responseType));

// Every field that affects what is sent; requests with the same key can share one call.
// The url's query params are already ordered by name (request-interceptor/sort-query-params), so
// the same params in any order give the same key. The body is already a serialized string here.
const getRequestKey = (config: RequestConfig): string => JSON.stringify({
    method: config.method,
    baseURL: config.baseURL,
    url: config.url,
    params: config.params,
    data: config.data,
    headers: AxiosHeaders.from(config.headers).toJSON(),
    withCredentials: config.withCredentials,
    responseType: config.responseType,
    timeout: config.timeout
});

// Each caller needs its own config: the 401 handler sets config._retry on it.
// JSON/text is still a raw string here, so only Blob/ArrayBuffer bodies get cloned.
const responseForCaller = (response: AxiosResponse, config: RequestConfig, role: CallerRole): AxiosResponse => ({
    ...response,
    config,
    data: role === 'coalesced' && typeof response.data === 'object' && response.data !== null
        ? structuredClone(response.data)
        : response.data
});

// A failure needs the same per-caller copy: the 401 and 403 handlers read error.config and error.response.
const errorForCaller = (error: unknown, config: RequestConfig, role: CallerRole): unknown => {
    if (!(error instanceof AxiosError)) return error;

    const response = error.response && responseForCaller(error.response, config, role);
    const callerError = new AxiosError(error.message, error.code, config, error.request, response);

    callerError.stack = error.stack;
    callerError.cause = error.cause;

    return callerError;
};

const createCallerPromise = (request: Promise<AxiosResponse>, config: RequestConfig, role: CallerRole): Promise<AxiosResponse> =>
    request.then(
        (response) => responseForCaller(response, config, role),
        (error) => Promise.reject(errorForCaller(error, config, role))
    );

export const coalesceRequests = (adapter: AxiosAdapter): AxiosAdapter => (config) => {
    if (!shouldCoalesce(config)) {
        const request = adapter(config);

        // A settled mutation may have changed server data (a save) or rotated session cookies, which
        // are not in the key (an auth refresh). A GET sent before it may now be stale, so a refetch
        // issued after it must not join that GET.
        if (!isCoalescedMethod(config)) request.then(clearInFlightRequests, clearInFlightRequests);

        return request;
    }

    const key = getRequestKey(config);
    const inFlightRequest = inFlightRequests.get(key);

    if (inFlightRequest) return createCallerPromise(inFlightRequest, config, 'coalesced');

    const request = adapter(config);

    // Only delete if this request still owns the key; a session reset may have let a newer one take it.
    const releaseKey = () => {
        if (inFlightRequests.get(key) === request) inFlightRequests.delete(key);
    };

    request.then(releaseKey, releaseKey);
    inFlightRequests.set(key, request);

    return createCallerPromise(request, config, 'primary');
};
