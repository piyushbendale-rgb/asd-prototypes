import { urlReplaceFirstSubdomain } from '@/utils/url';
import { get, post, put, del } from '@/services/api/http';
import { AxiosResponse, Params } from '@/services/api/http/types';
import { Campaign, CheckConflictResponse } from '@/models/Campaign';
import { CopyCampaignJobSummary } from '@/models/CopyCampaignJobSummary';
import { CopyCampaignPreviewDetail } from '@/models/CopyCampaignPreviewDetail';
import { CheckConflictType, SaveCampaignType } from '@/store/campaign-editor/slice';
import { InitiateCopyCampaignJobRequestSchema, PreviewCopyCampaignDetailsRequestSchema } from '@/dto/copy-campaign';

export const getList = async (siteId: string, params?: Params): Promise<AxiosResponse<{ merchandisingCampaigns: Array<Campaign>, nextPageToken: string | null }>> => {
    try {
        let url: string = `${process.env.NEXT_PUBLIC_CORE_API_V1}v1/core/sites/${siteId}/merchandisingCampaigns`;
        if (String(process.env.NEXT_PUBLIC_ENV) === 'production') url = urlReplaceFirstSubdomain(url, siteId);
        const response = await get(url, { ...params });
        return response;
    } catch (error) {
        throw error;
    }
};

export const getForId = async (siteId: string, campaignid: number): Promise<AxiosResponse<Campaign>> => {
    try {
        let url: string = `${process.env.NEXT_PUBLIC_CORE_API_V1}v1/core/sites/${siteId}/merchandisingCampaigns/${campaignid}`;
        if (String(process.env.NEXT_PUBLIC_ENV) === 'production') url = urlReplaceFirstSubdomain(url, siteId);
        const response = await get(url);
        return response;
    } catch (error) {
        throw error;
    }
};

export const create = async (siteId: string, data: SaveCampaignType): Promise<AxiosResponse<Campaign>> => {
    try {
        let url: string = `${process.env.NEXT_PUBLIC_CORE_API_V1}v1/core/sites/${siteId}/merchandisingCampaigns`;
        if (String(process.env.NEXT_PUBLIC_ENV) === 'production') url = urlReplaceFirstSubdomain(url, siteId);
        const response = await post(url, { ...data });
        return response;
    } catch (error) {
        throw error;
    }
};

export const update = async (siteId: string, campaignid: number, data: SaveCampaignType): Promise<AxiosResponse<Campaign>> => {
    try {
        let url: string = `${process.env.NEXT_PUBLIC_CORE_API_V1}v1/core/sites/${siteId}/merchandisingCampaigns/${campaignid}`;
        if (String(process.env.NEXT_PUBLIC_ENV) === 'production') url = urlReplaceFirstSubdomain(url, siteId);
        const response = await put(url, { ...data });
        return response;
    } catch (error) {
        throw error;
    }
};

export const remove = async (siteId: string, campaignid: number): Promise<AxiosResponse<void>> => {
    try {
        let url: string = `${process.env.NEXT_PUBLIC_CORE_API_V1}v1/core/sites/${siteId}/merchandisingCampaigns/${campaignid}`;
        if (String(process.env.NEXT_PUBLIC_ENV) === 'production') url = urlReplaceFirstSubdomain(url, siteId);
        const response = await del(url);
        return response;
    } catch (error) {
        throw error;
    }
};

export const batchCreate = async (siteId: string, data: SaveCampaignType[]): Promise<AxiosResponse<void>> => {
    try {
        let url: string = `${process.env.NEXT_PUBLIC_CORE_API_V1}v1/core/sites/${siteId}/merchandisingCampaigns:batchCreate`;
        if (String(process.env.NEXT_PUBLIC_ENV) === 'production') url = urlReplaceFirstSubdomain(url, siteId);
        const response = await post(url, data);
        return response;
    } catch (error) {
        throw error;
    }
};

export const batchDelete = async (siteId: string, campaignIds: number[]): Promise<AxiosResponse<void>> => {
    try {
        let url: string = `${process.env.NEXT_PUBLIC_CORE_API_V1}v1/core/sites/${siteId}/merchandisingCampaigns:batchDelete`;
        if (String(process.env.NEXT_PUBLIC_ENV) === 'production') url = urlReplaceFirstSubdomain(url, siteId);
        const response = await post(url, campaignIds);
        return response;
    } catch (error) {
        throw error;
    }
};

export const publish = async (siteId: string, data: { campaignIds: Array<number> }): Promise<AxiosResponse<void>> => {
    try {
        let url: string = `${process.env.NEXT_PUBLIC_CORE_API_V1}v1/core/sites/${siteId}/merchandisingCampaigns:publish`;
        if (String(process.env.NEXT_PUBLIC_ENV) === 'production') url = urlReplaceFirstSubdomain(url, siteId);
        const response = await post(url, { ...data });
        return response;
    } catch (error) {
        throw error;
    }
};

export const v0Publish = async (siteId: string, data: { campaignIds: Array<number> }): Promise<AxiosResponse<void>> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_CORE_API_BASE_URL}${siteId}/merchandisingcampaigns:publish`;
        const response = await post(url, { ...data });
        return response;
    } catch (error) {
        throw error;
    }
};

export const checkConflict = async (siteId: string, data: CheckConflictType): Promise<AxiosResponse<CheckConflictResponse>> => {
    try {
        let url: string = `${process.env.NEXT_PUBLIC_CORE_API_V1}v1/core/sites/${siteId}/merchandisingCampaigns:checkConflict`;
        if (String(process.env.NEXT_PUBLIC_ENV) === 'production') url = urlReplaceFirstSubdomain(url, siteId);
        const response = await post(url, { ...data });
        return response;
    } catch (error) {
        throw error;
    }
};

export const getCopyCampaignJobDetails = async (siteId: string, params?: Params): Promise<AxiosResponse<{ results: CopyCampaignJobSummary[] }>> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_CONSOLE_API_BASE_URL}${siteId}/merchandisingcampaigns/copy/job-details`;
        const response = await get(url, { ...params });
        return response;
    } catch (error) {
        throw error;
    }
};

export const getPreviewCopyCampaignDetails = async (siteId: string, data: PreviewCopyCampaignDetailsRequestSchema): Promise<AxiosResponse<{ results: CopyCampaignPreviewDetail[] }>> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_CONSOLE_API_BASE_URL}${siteId}/merchandisingcampaigns/bulk-preview-copy`;
        const response = await post(url, { ...data });
        return response;
    } catch (error) {
        throw error;
    }
};

export const initiateCopyCampaignJob = async (siteId: string, data: InitiateCopyCampaignJobRequestSchema): Promise<AxiosResponse<{ jobId: string }>> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_CONSOLE_API_BASE_URL}${siteId}/merchandisingcampaigns/copy`;
        const response = await post(url, { ...data });
        return response;
    } catch (error) {
        throw error;
    }
};
