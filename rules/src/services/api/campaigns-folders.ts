import { urlReplaceFirstSubdomain } from '@/utils/url';
import { CampaignFolder } from '@/models/CampaignFolder';
import { get, post, put, del } from '@/services/api/http';
import { AxiosResponse, Params } from '@/services/api/http/types';

export const getList = async (siteId: string, params?: Params): Promise<AxiosResponse<{ merchandisingFolders: Array<CampaignFolder>, nextPageToken?: string }>> => {
    try {
        let url: string = `${process.env.NEXT_PUBLIC_CORE_API_V1}v1/core/sites/${siteId}/merchandisingFolders`;
        if (String(process.env.NEXT_PUBLIC_ENV) === 'production') url = urlReplaceFirstSubdomain(url, siteId);
        const response = await get(url, { ...params });
        return response;
    } catch (error) {
        throw error;
    }
};

export const getForId = async (siteId: string, folderId: number): Promise<AxiosResponse<CampaignFolder>> => {
    try {
        let url: string = `${process.env.NEXT_PUBLIC_CORE_API_V1}v1/core/sites/${siteId}/merchandisingFolders/${folderId}`;
        if (String(process.env.NEXT_PUBLIC_ENV) === 'production') url = urlReplaceFirstSubdomain(url, siteId);
        
        const response = await get(url);
        return response;
    } catch (error) {
        throw error;
    }
};

export const create = async (siteId: string, data: Omit<CampaignFolder, 'type'>): Promise<AxiosResponse<CampaignFolder>> => {
    try {
        let url: string = `${process.env.NEXT_PUBLIC_CORE_API_V1}v1/core/sites/${siteId}/merchandisingFolders`;
        if (String(process.env.NEXT_PUBLIC_ENV) === 'production') url = urlReplaceFirstSubdomain(url, siteId);
        const response = await post(url, { ...data });
        return response;
    } catch (error) {
        throw error;
    }
};

export const update = async (siteId: string, folderId: number, data: Omit<CampaignFolder, 'type'>): Promise<AxiosResponse<CampaignFolder>> => {
    try {
        let url: string = `${process.env.NEXT_PUBLIC_CORE_API_V1}v1/core/sites/${siteId}/merchandisingFolders/${folderId}`;
        if (String(process.env.NEXT_PUBLIC_ENV) === 'production') url = urlReplaceFirstSubdomain(url, siteId);
        const response = await put(url, { ...data });
        return response;
    } catch (error) {
        throw error;
    }
};

export const remove = async (siteId: string, folderId: number): Promise<AxiosResponse<void>> => {
    try {
        let url: string = `${process.env.NEXT_PUBLIC_CORE_API_V1}v1/core/sites/${siteId}/merchandisingFolders/${folderId}`;
        if (String(process.env.NEXT_PUBLIC_ENV) === 'production') url = urlReplaceFirstSubdomain(url, siteId);
        const response = await del(url);
        return response;
    } catch (error) {
        throw error;
    }
};
