import { get, post } from '@/services/api/http';
import { JobStatusResponseSchema } from '@/dto/job-status';
import { AxiosResponse, Params } from '@/services/api/http/types';
import { ImportMerchOrPersonalizationDataRequestSchema } from '@/dto/import-merch-data';
import { StartSiteCopyRequestSchema, StartSiteCopyResponseSchema, } from '@/dto/site-copy';
import { ValidateSourceSiteRequestSchema, ValidateSourceSiteResponseSchema } from '@/dto/validate-source';
import { GetSearchSpringWebsiteInfoResponseSchema, GetSearchSpringWebsiteListResponseSchema } from '@/dto/get-search-spring-website';

export const startSiteCopyOrMigrate = async (data: StartSiteCopyRequestSchema): Promise<AxiosResponse<StartSiteCopyResponseSchema>> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_CONSOLE_API_BASE_URL}site-copy`;
        const response = await post(url, { ...data });
        return response;
    } catch (error) {
        throw error;
    }
};

export const importMerchOrPersonalizationData = async (data: ImportMerchOrPersonalizationDataRequestSchema): Promise<AxiosResponse<StartSiteCopyResponseSchema>> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_CONSOLE_API_BASE_URL}site-copy/merchandising-import`;
        const response = await post(url, { ...data });
        return response;
    } catch (error) {
        throw error;
    }
};

export const validateSourceSiteForCopy = async (data: ValidateSourceSiteRequestSchema): Promise<AxiosResponse<ValidateSourceSiteResponseSchema>> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_CONSOLE_API_BASE_URL}site-copy/validate-source`;
        const response = await post(url, { ...data });
        return response;
    } catch (error) {
        throw error;
    }
};

export const getJobStatus = async (jobId: string, params?: Params): Promise<AxiosResponse<JobStatusResponseSchema>> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_CONSOLE_API_BASE_URL}site-copy/${jobId}`;
        const response = await get(url, params);
        return response;
    } catch (error) {
        throw error;
    }
};

export const getSearchSpringWebsiteId = async (siteId: string, params?: Params): Promise<AxiosResponse<GetSearchSpringWebsiteInfoResponseSchema>> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_CONSOLE_API_BASE_URL}site-copy/ss-websites/${siteId}`;
        const response = await get(url, { ...params });
        return response;
    } catch (error) {
        throw error;
    }
};

export const getSearchSpringWebsiteList = async (params?: Params): Promise<AxiosResponse<GetSearchSpringWebsiteListResponseSchema[]>> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_CONSOLE_API_BASE_URL}site-copy/ss-websites`;
        const response = await get(url, params);
        return response;
    } catch (error) {
        throw error;
    }
};


