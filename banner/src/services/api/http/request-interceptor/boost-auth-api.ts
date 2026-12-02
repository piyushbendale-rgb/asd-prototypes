import { InternalAxiosRequestConfig } from 'axios';
import { getCookie, setCookie } from '@/utils/cookie';
import { AxiosInstance } from '@/services/api/http/types';

const boostauthApiAudience: string[] = [
    process.env.NEXT_PUBLIC_BOOST_CONFIG_ADMIN_API as string,
];

const isBoostAuthApiAudienceRequest = (url?: string): boolean =>
    !!url && boostauthApiAudience.some((baseUrl) => url.startsWith(baseUrl));

export async function generateBoostAuthToken(instance: AxiosInstance): Promise<void> {
    try {
        const response = await instance.post(
            `${process.env.NEXT_PUBLIC_AUTH_API_BASE_URL}/external/personalization`
        );

        if (response.status === 200) {
            const token = response.data.interServiceAuthHash;
            setCookie('_ba', token);
        }
    } catch (err) {
        throw err;
    }
}

export async function boostApiRequestAuthInterceptor(
    config: InternalAxiosRequestConfig<any>,
    instance: AxiosInstance
): Promise<InternalAxiosRequestConfig<any>> {
    if (isBoostAuthApiAudienceRequest(config.url)) {
        let token = getCookie('_ba');

        if (!token) {
            await generateBoostAuthToken(instance);
            token = getCookie('_ba');
        }

        if (token) {
            if (config.headers?.set) {
                config.headers.set('AuthenticationToken', token);
            } else {
                (config.headers as any)['AuthenticationToken'] = token;
            }
        }
    }
    return config;
}
