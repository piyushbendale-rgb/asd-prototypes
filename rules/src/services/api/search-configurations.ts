import { get, put, post } from '@/services/api/http';
import { urlReplaceFirstSubdomain } from '@/utils/url';
import { AxiosResponse, Params } from '@/services/api/http/types';
import { SearchConfiguration } from '@/models/SearchConfigurations';
import SearchConfigurationName from '@/enums/search-configuration-name';

// name -> configuration map, the v1 list endpoint takes no pagination params and returns the whole set
export const getList = async (siteId: string, params?: Params): Promise<AxiosResponse<{ searchConfigurations: Array<SearchConfiguration> }>> => {
    try {
        let url: string = `${process.env.NEXT_PUBLIC_CORE_API_V1}v1/core/sites/${siteId}/searchConfigurations`;
        if (String(process.env.NEXT_PUBLIC_ENV) === 'production') url = urlReplaceFirstSubdomain(url, siteId);
        const response = await get(url, { ...params });
        return response;
    } catch (error) {
        throw error;
    }
};

export const create = async (siteId: string, data: SearchConfiguration): Promise<AxiosResponse<SearchConfiguration>> => {
    try {
        let url: string = `${process.env.NEXT_PUBLIC_CORE_API_V1}v1/core/sites/${siteId}/searchConfigurations`;
        if (String(process.env.NEXT_PUBLIC_ENV) === 'production') url = urlReplaceFirstSubdomain(url, siteId);
        const response = await post(url, { ...data });
        return response;
    } catch (error) {
        throw error;
    }
};

export const getByName = async (siteId: string, name: string): Promise<AxiosResponse<SearchConfiguration>> => {
    try {
        let url: string = `${process.env.NEXT_PUBLIC_CORE_API_V1}v1/core/sites/${siteId}/searchConfigurations/${name}`;
        if (String(process.env.NEXT_PUBLIC_ENV) === 'production') url = urlReplaceFirstSubdomain(url, siteId);
        const response = await get(url);
        return response;
    } catch (error) {
        throw error;
    }
};

export const update = async (siteId: string, name: SearchConfigurationName, data: SearchConfiguration): Promise<AxiosResponse<SearchConfiguration>> => {
    try {
        let url: string = `${process.env.NEXT_PUBLIC_CORE_API_V1}v1/core/sites/${siteId}/searchConfigurations/${name}`;
        if (String(process.env.NEXT_PUBLIC_ENV) === 'production') url = urlReplaceFirstSubdomain(url, siteId);
        const response = await put(url, { ...data });
        return response;
    } catch (error) {
        throw error;
    }
};

// TODO: To be evaluated later for GET call need and artificial lag for batch calls -
// the batch endpoint replies with an empty body, so callers still have to re-read the list afterwards
export const createMany = async (siteId: string, data: Array<SearchConfiguration>): Promise<AxiosResponse<void>> => {
    try {
        let url: string = `${process.env.NEXT_PUBLIC_CORE_API_V1}v1/core/sites/${siteId}/searchConfigurations:batchCreate`;
        if (String(process.env.NEXT_PUBLIC_ENV) === 'production') url = urlReplaceFirstSubdomain(url, siteId);
        const response = await post(url, data);
        return response;
    } catch (error) {
        throw error;
    }
};

// Core API V0 Endpoints
export const v0GetList = async (siteId: string): Promise<AxiosResponse<Array<SearchConfiguration>>> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_CORE_API_BASE_URL}${siteId}/searchconfigurations`;
        const response = await get(url);
        return response;
    } catch (error) {
        throw error;
    }
};

export const v0Create = async (siteId: string, data: SearchConfiguration): Promise<AxiosResponse<{ [key: string]: number }>> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_CORE_API_BASE_URL}${siteId}/searchconfigurations`;
        const response = await post(url, { ...data });
        return response;
    } catch (error) {
        throw error;
    }
};

export const v0GetByName = async (siteId: string, name: string): Promise<AxiosResponse<SearchConfiguration>> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_CORE_API_BASE_URL}${siteId}/searchconfigurations/${name}`;
        const response = await get(url);
        return response;
    } catch (error) {
        throw error;
    }
};

export const v0Update = async (siteId: string, name: SearchConfigurationName, data: SearchConfiguration): Promise<AxiosResponse<void>> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_CORE_API_BASE_URL}${siteId}/searchconfigurations/${name}`;
        const response = await put(url, { ...data });
        return response;
    } catch (error) {
        throw error;
    }
};
