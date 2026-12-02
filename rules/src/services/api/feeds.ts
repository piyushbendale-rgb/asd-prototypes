import { Feed } from '@/models/Feeds';
import { get, put } from '@/services/api/http';
import { DataSyncFeed } from '@/models/DataSyncFeed';
import { urlReplaceFirstSubdomain } from '@/utils/url';
import { AxiosResponse, Params } from '@/services/api/http/types';

export const getList = async (siteId: string, params?: Params): Promise<AxiosResponse<{ feeds: Array<Feed & DataSyncFeed>, nextPageToken?: string | null }>> => {
    try {
        let url: string = `${process.env.NEXT_PUBLIC_CORE_API_V1}v1/core/sites/${siteId}/feeds`;
        if (String(process.env.NEXT_PUBLIC_ENV) === 'production') url = urlReplaceFirstSubdomain(url, siteId);
        const response = await get(url, { ...params });
        return response;
    } catch (error) {
        throw error;
    }
};

export const getAllSitesFeedsList = async (params?: Params): Promise<AxiosResponse<{ feeds: Array<Feed>, nextPageToken?: string | null }>> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_CORE_API_SYS_V1}v1/core/feeds`;
        const response = await get(url, { ...params });
        return response;
    } catch (error) {
        throw error;
    }
};

export const update = async (siteId: string, feedId: number, data: any): Promise<AxiosResponse<Feed & DataSyncFeed>> => {
    try {
        let url: string = `${process.env.NEXT_PUBLIC_CORE_API_V1}v1/core/sites/${siteId}/feeds/${feedId}`;
        if (String(process.env.NEXT_PUBLIC_ENV) === 'production') url = urlReplaceFirstSubdomain(url, siteId);
        const response = await put(url, { ...data });
        return response;
    } catch (error) {
        throw error;
    }
};

export const getScheduleInfo = async (params?: Params): Promise<AxiosResponse<{ results: Array<{ value: number, schedule: string }> }>> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_CONSOLE_API_BASE_URL}sync/schedule-info`;
        const response = await get(url, params);
        return response;
    } catch (error) {
        throw error;
    }
};
