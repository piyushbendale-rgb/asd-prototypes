import { InternalAxiosRequestConfig } from 'axios';

export function coreApiRequest(config: InternalAxiosRequestConfig<any>): void {
    if (config.url?.includes(process.env.NEXT_PUBLIC_CORE_API_BASE_URL as string)) {
        config.headers['X-Client-Name'] = process.env.NEXT_PUBLIC_SMC_APP_VERSION;
    }
}
