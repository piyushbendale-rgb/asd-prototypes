import { urlReplaceFirstSubdomain } from '@/utils/url';
import { get, post, del, put } from '@/services/api/http';
import { AxiosResponse, Params } from '@/services/api/http/types';
import { AutoCompleteCurations } from '@/models/AutoCompleteCurations';

export const getList = async (siteId: string, params?: Params): Promise<AxiosResponse<{ autocompleteCurations: Array<AutoCompleteCurations>, nextPageToken?: string | null }>> => {
    try {
        let url: string = `${process.env.NEXT_PUBLIC_CORE_API_V1}v1/core/sites/${siteId}/autocompleteCurations`;
        if (String(process.env.NEXT_PUBLIC_ENV) === 'production') url = urlReplaceFirstSubdomain(url, siteId);
        const response = await get(url, { ...params });
        return response;
    } catch (error) {
        throw error;
    }
};

export const create = async (siteId: string, data: AutoCompleteCurations): Promise<AxiosResponse<AutoCompleteCurations>> => {
    try {
        let url: string = `${process.env.NEXT_PUBLIC_CORE_API_V1}v1/core/sites/${siteId}/autocompleteCurations`;
        if (String(process.env.NEXT_PUBLIC_ENV) === 'production') url = urlReplaceFirstSubdomain(url, siteId);
        const response = await post(url, { ...data });
        return response;
    } catch (error) {
        throw error;
    }
};

export const update = async (siteId: string, autoCompleteCurationsId: number, data: AutoCompleteCurations): Promise<AxiosResponse<AutoCompleteCurations>> => {
    try {
        let url: string = `${process.env.NEXT_PUBLIC_CORE_API_V1}v1/core/sites/${siteId}/autocompleteCurations/${autoCompleteCurationsId}`;
        if (String(process.env.NEXT_PUBLIC_ENV) === 'production') url = urlReplaceFirstSubdomain(url, siteId);
        const response = await put(url, { ...data });
        return response;
    } catch (error) {
        throw error;
    }
};

export const remove = async (siteId: string, autoCompleteCurationId: number): Promise<AxiosResponse<void>> => {
    try {
        let url: string = `${process.env.NEXT_PUBLIC_CORE_API_V1}v1/core/sites/${siteId}/autocompleteCurations/${autoCompleteCurationId}`;
        if (String(process.env.NEXT_PUBLIC_ENV) === 'production') url = urlReplaceFirstSubdomain(url, siteId);
        const response = await del(url);
        return response;
    } catch (error) {
        throw error;
    }
};

export const reorder = async (siteId: string, data: Array<number>): Promise<AxiosResponse<void>> => {
    try {
        let url: string = `${process.env.NEXT_PUBLIC_CORE_API_V1}v1/core/sites/${siteId}/autocompleteCurations:reorder`;
        if (String(process.env.NEXT_PUBLIC_ENV) === 'production') url = urlReplaceFirstSubdomain(url, siteId);
        const response = await post(url, data);
        return response;
    } catch (error) {
        throw error;
    }
};
