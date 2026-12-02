import { AxiosResponse } from 'axios';
import { post } from '@/services/api/http';
import { FieldStats } from '@/models/FieldStats';
import { Data } from '@/services/api/http/types';
import { urlReplaceFirstSubdomain } from '@/utils/url';
import { SearchProducts } from '@/models/SearchProducts';
import { PreviewProducts } from '@/models/PreviewProducts';

export const getSearchedProducts = async (siteId: string, data: Data, params: URLSearchParams): Promise<AxiosResponse<SearchProducts>> => {
    try {
        let url: string = `${process.env.NEXT_PUBLIC_SEARCH_API_BASE_URL}search/search.json?${params.toString()}`;
        if (String(process.env.NEXT_PUBLIC_ENV) === 'production') url = urlReplaceFirstSubdomain(url, siteId);

        const response = await post(url, data, undefined, undefined, { skipIncludeCredentials: true });
        return response;
    } catch (error) {
        throw error;
    }
};

export const getProductById = async (siteId: string, data: Data): Promise<AxiosResponse<SearchProducts>> => {
    try {
        let url: string = `${process.env.NEXT_PUBLIC_SEARCH_API_BASE_URL}v1/item/search`;
        if (String(process.env.NEXT_PUBLIC_ENV) === 'production') url = urlReplaceFirstSubdomain(url, siteId);

        const response = await post(url, data, undefined, undefined, { skipIncludeCredentials: true });
        return response;
    } catch (error) {
        throw error;
    }
};

export const getPreviewProducts = async (siteId: string, data: Data, params: URLSearchParams): Promise<AxiosResponse<PreviewProducts>> => {
    try {
        let url: string = `${process.env.NEXT_PUBLIC_SEARCH_API_BASE_URL}search/explain?${params.toString()}`; //TODO: use proper Params type
        if (String(process.env.NEXT_PUBLIC_ENV) === 'production') url = urlReplaceFirstSubdomain(url, siteId);

        const response = await post(url, data, undefined, undefined, { skipIncludeCredentials: true });
        return response;
    } catch (error) {
        throw error;
    }
};

export const getFieldStats = async (siteId: string, data: { index: string, field: string }): Promise<AxiosResponse<FieldStats>> => {
    try {
        let url: string = `${process.env.NEXT_PUBLIC_SEARCH_API_BASE_URL}v1/field/stats`;
        if (String(process.env.NEXT_PUBLIC_ENV) === 'production') url = urlReplaceFirstSubdomain(url, siteId);

        const response = await post(url, data, undefined, undefined, { skipIncludeCredentials: true });
        response.data = {
            field: data.field,
            uniqueValues: response.data.stats[data.field].uniqueValues
                .filter((facetValue: { value: string | null, recordCount: number }) => facetValue.value !== null)
        };
        return response;
    } catch (error) {
        throw error;
    }
};
