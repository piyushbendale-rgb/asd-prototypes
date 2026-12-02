import { InternalIps } from '@/models/InternalIps';
import { urlReplaceFirstSubdomain } from '@/utils/url';
import { get, post, del, patch } from '@/services/api/http';
import { AxiosResponse, Params } from '@/services/api/http/types';

export const getList = async (siteId: string, params?: Params): Promise<AxiosResponse<{ internalIps: Array<InternalIps>, nextPageToken?: string | null }>> => {
    try {
        let url: string = `${process.env.NEXT_PUBLIC_CORE_API_V1}v1/core/sites/${siteId}/internalIps`;
        if (String(process.env.NEXT_PUBLIC_ENV) === 'production') url = urlReplaceFirstSubdomain(url, siteId);
        const response = await get(url, { ...params });
        return response;
    } catch (error) {
        throw error;
    }
};

export const create = async (siteId: string, ips: InternalIps): Promise<AxiosResponse<InternalIps>> => {
    try {
        let url: string = `${process.env.NEXT_PUBLIC_CORE_API_V1}v1/core/sites/${siteId}/internalIps`;
        if (String(process.env.NEXT_PUBLIC_ENV) === 'production') url = urlReplaceFirstSubdomain(url, siteId);
        const response = await post(url, { ...ips });
        return response;
    } catch (error) {
        throw error;
    }
};

export const update = async (siteId: string, internalIpId: string, data: InternalIps): Promise<AxiosResponse<InternalIps>> => {
    try {
        let url = `${process.env.NEXT_PUBLIC_CORE_API_V1}v1/core/sites/${siteId}/internalIps/${internalIpId}`;
        if (String(process.env.NEXT_PUBLIC_ENV) === 'production') url = urlReplaceFirstSubdomain(url, siteId);
        const response = await patch(url, { ...data }, { updateMask: 'start,end,description' } );
        return response;
    } catch (error) {
        throw error;
    }
};

export const remove = async (siteId: string, internalIpId: string): Promise<AxiosResponse<void>> => {
    try {
        let url = `${process.env.NEXT_PUBLIC_CORE_API_V1}v1/core/sites/${siteId}/internalIps/${internalIpId}`;
        if (String(process.env.NEXT_PUBLIC_ENV) === 'production') url = urlReplaceFirstSubdomain(url, siteId);
        return await del(url);
    } catch (error) {
        throw error;
    }
};
