import { emitEvent } from '@/hooks/useEventBus';
import { getCookie, setCookie } from '@/utils/cookie';
import { AxiosError, AxiosInstance, InternalAxiosRequestConfig } from '@/services/api/http/types';

// APIs that require boost (personlization) api authentication
const AUTH_API_AUDIENCE: string[] = [
    process.env.NEXT_PUBLIC_BOOST_CONFIG_ADMIN_API as string,
    process.env.NEXT_PUBLIC_BOOST_CONFIG_ADMIN_GATEWAY as string
];

const isBoostAuthApiAudienceRequest = (url?: string): boolean =>
    !!url && AUTH_API_AUDIENCE.some((baseUrl) => url.startsWith(baseUrl));

async function regenerateBoostAuthToken(instance: AxiosInstance, maxRetries = 3): Promise<void> {
    for (let attempt = 1; attempt <= maxRetries; attempt++) {
        try {
            const response = await instance.post(`${process.env.NEXT_PUBLIC_AUTH_API_BASE_URL}/external/personalization`);
            if (response.status === 200) {
                const token = response.data.interServiceAuthHash;
                setCookie('_ba', token, { secure: true, sameSite: 'Lax' }); //Kept this token at session so that can be generated again.
            }
            return; // success → exit function
        } catch (err) {
            if (attempt === maxRetries) {
                emitEvent('AUTH_SESSION_REFRESH_FAILURE_EVENT');
                throw err;
            }
        }
    }
}

// Handle 401 errors (token expired → refresh + emit, success)
export async function handleBoostApiAudience401Error(
    error: AxiosError,
    instance: AxiosInstance
) {
    const originalRequest = error.config as InternalAxiosRequestConfig<any> & { _retry?: boolean };

    const shouldRetry =
        error.response?.status === 401 &&
        isBoostAuthApiAudienceRequest(originalRequest.url) &&
        !originalRequest._retry;

    if (!shouldRetry) {
        return Promise.reject(error);
    }

    originalRequest._retry = true;

    try {
        await regenerateBoostAuthToken(instance);

        // attach refreshed token to the retried request
        const refreshedToken = getCookie('_ba');
        if (refreshedToken) {
            if (originalRequest.headers?.set) {
                // Axios v1+ (AxiosHeaders)
                originalRequest.headers.set('AuthenticationToken', `${refreshedToken}`);
            } else {
                //fallback
                (originalRequest.headers as any)['AuthenticationToken'] = `${refreshedToken}`;
            }
        }

        return instance(originalRequest);
    } catch (refreshError) {
        return Promise.reject(refreshError);
    }
}

// Handle 403 errors (forbidden → no retry, just emit + reject)
//TODO: Need to check if below function is required and boost api ever throws forbidden error
export function handleBoostAuthApiAudience403Error(error: AxiosError) {
    const isForbidden =
        error.response?.status === 403 &&
        isBoostAuthApiAudienceRequest(error.config?.url);

    if (isForbidden) {
        emitEvent('AUTH_FORBIDDEN_EVENT');
    }

    return Promise.reject(error);
}
