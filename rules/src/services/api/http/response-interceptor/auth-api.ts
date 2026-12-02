import dayjs from 'dayjs';
import { emitEvent } from '@/hooks/useEventBus';
import { Mutex, withTimeout } from 'async-mutex';
import { trackUserFlowEvent } from '@/utils/userflow';
import { removeCookie, setCookie } from '@/utils/cookie';
import { AxiosError, AxiosInstance, InternalAxiosRequestConfig } from '@/services/api/http/types';

const baseMutex = new Mutex();
const mutexWithTimeout = withTimeout(baseMutex, 5000);
// Written by refresh owner while lock is held → read safely by waitForUnlock() callers
let lastRefreshError: unknown = null;

// APIs that require authentication
const AUTH_API_AUDIENCE: (string | RegExp)[] = [
    process.env.NEXT_PUBLIC_CORE_API_BASE_URL as string,
    `${process.env.NEXT_PUBLIC_CORE_API_HOST}tmp` as string,
    process.env.NEXT_PUBLIC_INSIGHTS_CORS_API_BASE_URL as string,
    `${process.env.NEXT_PUBLIC_AUTH_API_BASE_URL}/external` as string,
    `${process.env.NEXT_PUBLIC_AUTH_API_BASE_URL}/user/signup-request` as string,
    process.env.NEXT_PUBLIC_ETL_API_BASE_URL as string,
    process.env.NEXT_PUBLIC_CONSOLE_API_BASE_URL as string,
    `${process.env.NEXT_PUBLIC_CORE_API_V1}v1/core/` as string,
    `${process.env.NEXT_PUBLIC_CORE_API_SYS_V1}v1/core/` as string,
    process.env.NEXT_PUBLIC_SHOPPING_ASSISTANT_API_URL as string,
    /^https:\/\/[a-zA-Z0-9-]+\.a\.athoscommerce\.net\/v1\/core\//,
];

const SKIP_AUDIENCE_ROUTES: string[] = [
    `${process.env.NEXT_PUBLIC_INSIGHTS_CORS_API_BASE_URL}v1/google-analytics-admin/audience`,
];

const isSkipAudienceRequest = (url?: string): boolean => {
    if (!url) return false;
    // Remove any parameters and check base URL
    const { origin, pathname } = new URL(url);
    const normalizedUrl = `${origin}${pathname}`;

    return SKIP_AUDIENCE_ROUTES.some((route) =>
        normalizedUrl.startsWith(route)
    );
};

const isAuthApiAudienceRequest = (url?: string): boolean =>
    !!url && AUTH_API_AUDIENCE.some((baseUrl) =>
        typeof baseUrl === 'string' ? url.startsWith(baseUrl) : baseUrl.test(url)
    );

async function refreshSession(instance: AxiosInstance, maxRetries = 3): Promise<void> {
    for (let attempt = 1; attempt <= maxRetries; attempt++) {
        try {
            const response = await instance.post(`${process.env.NEXT_PUBLIC_AUTH_API_BASE_URL}/session/refresh`);
            trackUserFlowEvent('session_refresh_attempted', { attempt_count: attempt }, true);

            if (response.status === 204) {
                const encodedFrontToken = response.headers['front-token'] as string;
                const decodedToken = JSON.parse(Buffer.from(encodedFrontToken, 'base64').toString('utf-8'));
                const expiry = dayjs.unix(decodedToken.up.exp).add(2, 'hour').toDate().toUTCString();
                // Remove existing cookie across domain levels before setting the updated value
                removeCookie('front-token');
                setCookie('front-token', encodedFrontToken, { expires: expiry, secure: true, sameSite: 'Lax' });
                trackUserFlowEvent('auth_session_refresh_successful', null, true);
                emitEvent('AUTH_SESSION_REFRESH_SUCCESS_EVENT');
            }
            // Artificial Delay: Extends the lock duration so late-arriving 401s hit the 'isLocked' check and join the queue instead of starting a new race.
            await new Promise(r => setTimeout(r, 75));
            return; // success → exit function
        } catch (err) {
            const error = err as AxiosError;
            const userFlowError = {
                errorMessage: error?.message?.slice(0, 4900),
                stack: error?.stack?.slice(0, 4900),
                attempt_count: attempt,
            };

            trackUserFlowEvent('session_refresh_attempt_failed', userFlowError, true);

            if (attempt === maxRetries) {
                emitEvent('AUTH_SESSION_REFRESH_FAILURE_EVENT');
                trackUserFlowEvent('auth_session_refresh_failure', userFlowError, true);
                throw err;
            }
        }
    }
}
// Handle 401 errors (token expired → refresh + emit, success)
export async function handleAuthApiAudience401Error(
    error: AxiosError,
    instance: AxiosInstance
) {
    const originalRequest = error.config as InternalAxiosRequestConfig<any> & { _retry?: boolean };

    const shouldRetry =
        error.response?.status === 401 &&
        isAuthApiAudienceRequest(originalRequest.url) &&
        !originalRequest._retry;

    if (!shouldRetry) {
        return Promise.reject(error);
    }

    originalRequest._retry = true;

    // Previous refresh in this cycle already failed
    if (lastRefreshError) {
        return Promise.reject(lastRefreshError);
    }

    try {
        if (mutexWithTimeout.isLocked()) {
            await mutexWithTimeout.waitForUnlock();
            // Refresh owner failed → do not retry
            if (lastRefreshError) {
                return Promise.reject(lastRefreshError);
            }
        } else {
            try {
                await mutexWithTimeout.runExclusive(async () => {
                    try {
                        // Guard: previous failed cycle
                        if (lastRefreshError) throw lastRefreshError;
                        await refreshSession(instance);
                        lastRefreshError = null;
                    } catch (err) {
                        // Error with refreshSession
                        lastRefreshError = err;
                        throw err;
                    }
                });
            } catch (err) {
                // Mutex Timeout Error
                lastRefreshError = lastRefreshError ?? err;
                baseMutex.cancel();
                throw err;
            }
        }

        return instance(originalRequest);
    } catch (refreshError) {
        return Promise.reject(refreshError);
    }
}

// Handle 403 errors (forbidden → no retry, just emit + reject)
export function handleAuthApiAudience403Error(error: AxiosError) {
    const isForbidden =
        error.response?.status === 403 &&
        isAuthApiAudienceRequest(error.config?.url) &&
        !isSkipAudienceRequest(error.config?.url);

    if (isForbidden) {
        trackUserFlowEvent(
            'access_forbidden',
            {
                application_url: window.location.href,
                api_url: error.config?.url
            },
            true
        );
        emitEvent('AUTH_FORBIDDEN_EVENT');
    }

    return Promise.reject(error);
}
