import { DevNote } from '@/models/DevNote';
import { get, post, put } from '@/services/api/http';
import { urlReplaceFirstSubdomain } from '@/utils/url';
import { AxiosResponse } from '@/services/api/http/types';

export const getForSiteId = async (siteId: string): Promise<AxiosResponse<DevNote>> => {
    try {
        let url: string = `${process.env.NEXT_PUBLIC_CORE_API_V1}v1/core/sites/${siteId}/devNotes`;
        if (String(process.env.NEXT_PUBLIC_ENV) === 'production') url = urlReplaceFirstSubdomain(url, siteId);
        const response = await get(url);
        return response;
    } catch (error) {
        throw error;
    }
};

export const create = async (siteId: string, data: DevNote): Promise<AxiosResponse<DevNote>> => {
    try {
        let url: string = `${process.env.NEXT_PUBLIC_CORE_API_V1}v1/core/sites/${siteId}/devNotes`;
        if (String(process.env.NEXT_PUBLIC_ENV) === 'production') url = urlReplaceFirstSubdomain(url, siteId);
        const response = await post(url, { ...data });
        return response;
    } catch (error) {
        throw error;
    }
};

export const update = async (siteId: string, data: DevNote): Promise<AxiosResponse<DevNote>> => {
    try {
        let url: string = `${process.env.NEXT_PUBLIC_CORE_API_V1}v1/core/sites/${siteId}/devNotes`;
        if (String(process.env.NEXT_PUBLIC_ENV) === 'production') url = urlReplaceFirstSubdomain(url, siteId);
        const response = await put(url, { ...data });
        return response;
    } catch (error) {
        throw error;
    }
};
