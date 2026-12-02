import { Field } from '@/models/Field';
import { FieldStats } from '@/models/FieldStats';
import { get, put, post } from '@/services/api/http';
import { urlReplaceFirstSubdomain } from '@/utils/url';
import { AxiosResponse, Params } from '@/services/api/http/types';

export const getList = async (siteId: string, params?: Params): Promise<AxiosResponse<{ fields: Array<Field>, nextPageToken?: string | null }>> => {
    try {
        let url: string = `${process.env.NEXT_PUBLIC_CORE_API_V1}v1/core/sites/${siteId}/fields`;
        if (String(process.env.NEXT_PUBLIC_ENV) === 'production') url = urlReplaceFirstSubdomain(url, siteId);
        const response = await get(url, { ...params });
        return response;
    } catch (error) {
        throw error;
    }
};

export const getForId = async (siteId: string, fieldId: number): Promise<AxiosResponse<Field>> => {
    try {
        let url: string = `${process.env.NEXT_PUBLIC_CORE_API_V1}v1/core/sites/${siteId}/fields/${fieldId}`;
        if (String(process.env.NEXT_PUBLIC_ENV) === 'production') url = urlReplaceFirstSubdomain(url, siteId);
        const response = await get(url);
        return response;
    } catch (error) {
        throw error;
    }
};

export const update = async (siteId: string, fieldId: number, data: Field): Promise<AxiosResponse<Field>> => {
    try {
        let url: string = `${process.env.NEXT_PUBLIC_CORE_API_V1}v1/core/sites/${siteId}/fields/${fieldId}`;
        if (String(process.env.NEXT_PUBLIC_ENV) === 'production') url = urlReplaceFirstSubdomain(url, siteId);
        const response = await put(url, { ...data });
        return response;
    } catch (error) {
        throw error;
    }
};

export const reorder = async (siteId: string, fieldIds: number[]): Promise<AxiosResponse<void>> => {
    try {
        let url: string = `${process.env.NEXT_PUBLIC_CORE_API_V1}v1/core/sites/${siteId}/fields:reorder`;
        if (String(process.env.NEXT_PUBLIC_ENV) === 'production') url = urlReplaceFirstSubdomain(url, siteId);
        const response = await post(url, fieldIds);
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
