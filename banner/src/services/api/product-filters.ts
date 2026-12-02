import { ProductFilter } from '@/models/ProductFilter';
import { get, post, put, del } from '@/services/api/http';
import { urlReplaceFirstSubdomain } from '@/utils/url';
import { AxiosResponse, Params } from '@/services/api/http/types';

// CRUD operations
export const getList = async (siteId: string, params?: Params): Promise<AxiosResponse<{ recordModifiers: Array<ProductFilter> }>> => {
    try {
        let url: string = `${process.env.NEXT_PUBLIC_CORE_API_V1}v1/core/sites/${siteId}/recordModifiers`;
        if (String(process.env.NEXT_PUBLIC_ENV) === 'production') url = urlReplaceFirstSubdomain(url, siteId);
        const response = await get(url, { ...params });
        return response;
    } catch (error) {
        throw error;
    }
};

export const getForId = async (siteId: string, filterId: number): Promise<AxiosResponse<ProductFilter>> => {
    try {
        let url: string = `${process.env.NEXT_PUBLIC_CORE_API_V1}v1/core/sites/${siteId}/recordModifiers/${filterId}`;
        if (String(process.env.NEXT_PUBLIC_ENV) === 'production') url = urlReplaceFirstSubdomain(url, siteId);
        const response = await get(url);
        return response;
    } catch (error) {
        throw error;
    }
};

export const create = async (siteId: string, data: ProductFilter): Promise<AxiosResponse<ProductFilter>> => {
    try {
        let url: string = `${process.env.NEXT_PUBLIC_CORE_API_V1}v1/core/sites/${siteId}/recordModifiers`;
        if (String(process.env.NEXT_PUBLIC_ENV) === 'production') url = urlReplaceFirstSubdomain(url, siteId);
        const response = await post(url, { ...data });
        return response;
    } catch (error) {
        throw error;
    }
};

export const update = async (siteId: string, filterId: number, data: ProductFilter): Promise<AxiosResponse<ProductFilter>> => {
    try {
        let url: string = `${process.env.NEXT_PUBLIC_CORE_API_V1}v1/core/sites/${siteId}/recordModifiers/${filterId}`;
        if (String(process.env.NEXT_PUBLIC_ENV) === 'production') url = urlReplaceFirstSubdomain(url, siteId);
        const response = await put(url, { ...data });
        return response;
    } catch (error) {
        throw error;
    }
};

export const remove = async (siteId: string, filterId: number): Promise<AxiosResponse<void>> => {
    try {
        let url: string = `${process.env.NEXT_PUBLIC_CORE_API_V1}v1/core/sites/${siteId}/recordModifiers/${filterId}`;
        if (String(process.env.NEXT_PUBLIC_ENV) === 'production') url = urlReplaceFirstSubdomain(url, siteId);
        const response = await del(url);
        return response;
    } catch (error) {
        throw error;
    }
};
