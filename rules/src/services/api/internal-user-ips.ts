import { get, post } from '@/services/api/http';
import { urlReplaceFirstSubdomain } from '@/utils/url';
import { AxiosResponse, Params } from '@/services/api/http/types';

// the plain /internalIps route is a newer v2 shape returning rich IP-range objects - this stays on the
// /v0 route, whose payload is still a flat list of IP strings as the UI expects
export const getList = async (siteId: string, params?: Params): Promise<AxiosResponse<{ internalIps: Array<string> }>> => {
    try {
        let url: string = `${process.env.NEXT_PUBLIC_CORE_API_V1}v1/core/sites/${siteId}/internalIps/v0`;
        if (String(process.env.NEXT_PUBLIC_ENV) === 'production') url = urlReplaceFirstSubdomain(url, siteId);
        const response = await get(url, params);
        return response;
    } catch (error) {
        throw error;
    }
};

export const batchCreate = async (siteId: string, ips: string[]): Promise<AxiosResponse<void>> => {
    try {
        let url: string = `${process.env.NEXT_PUBLIC_CORE_API_V1}v1/core/sites/${siteId}/internalIps/v0:batchCreate`;
        if (String(process.env.NEXT_PUBLIC_ENV) === 'production') url = urlReplaceFirstSubdomain(url, siteId);
        const response = await post(url, ips);
        return response;
    } catch (error) {
        throw error;
    }
};

export const batchDelete = async (siteId: string, ips: string[]): Promise<AxiosResponse<void>> => {
    try {
        let url: string = `${process.env.NEXT_PUBLIC_CORE_API_V1}v1/core/sites/${siteId}/internalIps/v0:batchDelete`;
        if (String(process.env.NEXT_PUBLIC_ENV) === 'production') url = urlReplaceFirstSubdomain(url, siteId);
        const response = await post(url, ips);
        return response;
    } catch (error) {
        throw error;
    }
};
