import { urlReplaceFirstSubdomain } from '@/utils/url';
import { get, post, del, put } from '@/services/api/http';
import { AxiosResponse, Params } from '@/services/api/http/types';
import { AutoCompleteBlockList } from '@/models/AutoCompleteBlockList';

export const getList = async (siteId: string, params?: Params): Promise<AxiosResponse<{ autocompleteBlocklists: Array<AutoCompleteBlockList>, nextPageToken?: string | null }>> => {
    try {
        let url: string = `${process.env.NEXT_PUBLIC_CORE_API_V1}v1/core/sites/${siteId}/autocompleteBlocklist`;
        if (String(process.env.NEXT_PUBLIC_ENV) === 'production') url = urlReplaceFirstSubdomain(url, siteId);
        const response = await get(url, { ...params });
        return response;
    } catch (error) {
        throw error;
    }
};

export const create = async (siteId: string, data: AutoCompleteBlockList): Promise<AxiosResponse<AutoCompleteBlockList>> => {
    try {
        let url: string = `${process.env.NEXT_PUBLIC_CORE_API_V1}v1/core/sites/${siteId}/autocompleteBlocklist`;
        if (String(process.env.NEXT_PUBLIC_ENV) === 'production') url = urlReplaceFirstSubdomain(url, siteId);
        const response = await post(url, { ...data });
        return response;
    } catch (error) {
        throw error;
    }
};

export const update = async (siteId: string, data: AutoCompleteBlockList): Promise<AxiosResponse<AutoCompleteBlockList>> => {
    try {
        let url: string = `${process.env.NEXT_PUBLIC_CORE_API_V1}v1/core/sites/${siteId}/autocompleteBlocklist/${data.id}`;
        if (String(process.env.NEXT_PUBLIC_ENV) === 'production') url = urlReplaceFirstSubdomain(url, siteId);
        const response = await put(url, { ...data });
        return response;
    } catch (error) {
        throw error;
    }
};

export const remove = async (siteId: string, autoCompleteBlockListId: number): Promise<AxiosResponse<void>> => {
    try {
        let url: string = `${process.env.NEXT_PUBLIC_CORE_API_V1}v1/core/sites/${siteId}/autocompleteBlocklist/${autoCompleteBlockListId}`;
        if (String(process.env.NEXT_PUBLIC_ENV) === 'production') url = urlReplaceFirstSubdomain(url, siteId);
        const response = await del(url);
        return response;
    } catch (error) {
        throw error;
    }
};
