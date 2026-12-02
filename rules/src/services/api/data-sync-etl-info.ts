import { get, post } from '@/services/api/http';
import { DataSyncInfo } from '@/models/DataSyncInfo';
import { IndexHistory } from '@/models/IndexHistory';
import { StartIndexing } from '@/models/StartIndexing';
import { CancelIndexing } from '@/models/CancelIndexing';
import { AxiosResponse, Params } from '@/services/api/http/types';
import { ValidateIndexabilityStatusResponse } from '@/models/SiteIndexabilityStatusResponse';

export const getDataSyncInfoEtl = async (params?: Params):
    Promise<AxiosResponse<{ results: DataSyncInfo }>> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_CONSOLE_API_BASE_URL}sync/data-info/find`;
        const response = await get(url, { ...params });
        return response;
    } catch (error) {
        throw error;
    }
};

export const getIndexLogHistoryEtl = async (data: any):
    Promise<AxiosResponse<{ result: IndexHistory[] }>> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_CONSOLE_API_BASE_URL}indexing/logs`;
        const response = await post(url, { ...data });
        return response;
    } catch (error) {
        throw error;
    }
};

export const getActivatedIndexLogHistoryEtl = async (data: any):
    Promise<AxiosResponse<{ result: IndexHistory[] }>> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_CONSOLE_API_BASE_URL}indexing/activated/logs`;
        const response = await post(url, { ...data });
        return response;
    } catch (error) {
        throw error;
    }
};

export const enableLiveIndexing = async (data: any):
    Promise<AxiosResponse<{ result: any }>> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_CONSOLE_API_BASE_URL}indexing/live/enable`;
        const response = await post(url, { ...data });
        return response;
    } catch (error) {
        throw error;
    }
};

export const disableLiveIndexing = async (data: any):
    Promise<AxiosResponse<{ result: any }>> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_CONSOLE_API_BASE_URL}indexing/live/disable`;
        const response = await post(url, { ...data });
        return response;
    } catch (error) {
        throw error;
    }
};

export const startIndexing = async (data: StartIndexing):
    Promise<AxiosResponse<{ result: any }>> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_CONSOLE_API_BASE_URL}indexing/start`;
        const response = await post(url, { ...data });
        return response;
    } catch (error) {
        throw error;
    }
};

export const cancelIndexing = async (data: CancelIndexing):
    Promise<AxiosResponse<{ result: any }>> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_CONSOLE_API_BASE_URL}indexing/cancel`;
        const response = await post(url, { ...data });
        return response;
    } catch (error) {
        throw error;
    }
};

export const enableDeltaIndexing = async (data: { siteId: string }):
    Promise<AxiosResponse> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_CONSOLE_API_BASE_URL}indexing/delta/enable`;
        const response = await post(url, { ...data });
        return response;
    } catch (error) {
        throw error;
    }
};

export const disableDeltaIndexing = async (data: { siteId: string }):
    Promise<AxiosResponse> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_CONSOLE_API_BASE_URL}indexing/delta/disable`;
        const response = await post(url, { ...data });
        return response;
    } catch (error) {
        throw error;
    }
};

export const validateIndexabilityStatus = async (data: { siteId: string, feedId: number }): Promise<AxiosResponse<ValidateIndexabilityStatusResponse>> => {
    try {
        const url = `${process.env.NEXT_PUBLIC_CONSOLE_API_BASE_URL}indexing/validate-indexability-status`;
        return await post(url, { ...data });
    } catch (error) {
        throw error;
    }
};
