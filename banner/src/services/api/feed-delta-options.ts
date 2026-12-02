import { get, post, put } from '@/services/api/http';
import { FeedDeltaOptions } from '@/models/FeedDeltaOptions';
import { AxiosResponse, Params } from '@/services/api/http/types';

export const getFeedDeltaOptions = async (data: { siteId: string, feedId: number }): Promise<AxiosResponse<FeedDeltaOptions>> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_CONSOLE_API_BASE_URL}indexing/delta/options`;
        const response = await post(url, data);
        return response;
    } catch (error) {
        throw error;
    }
};

export const updateFeedDeltaOptions = async (data: FeedDeltaOptions & { siteId: string, feedId: number }): Promise<AxiosResponse> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_CONSOLE_API_BASE_URL}indexing/delta/options`;
        const response = await put(url, { ...data });
        return response;
    } catch (error) {
        throw error;
    }
};

export const getDeltaScheduleInfo = async (params: Params): Promise<AxiosResponse<{ results: Array<{ value: number, schedule: string }> }>> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_CONSOLE_API_BASE_URL}sync/delta/schedule-info`;
        const response = await get(url, params);
        return response;
    } catch (error) {
        throw error;
    }
};
