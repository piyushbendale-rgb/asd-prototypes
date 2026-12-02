import { get, put } from '@/services/api/http';
import { urlReplaceFirstSubdomain } from '@/utils/url';
import SearchSettings from '@/models/SearchSettings';
import { AxiosResponse } from '@/services/api/http/types';

export const getList = async (siteId: string): Promise<AxiosResponse<SearchSettings>> => {
    try {
        let url: string = `${process.env.NEXT_PUBLIC_CORE_API_V1}v1/core/sites/${siteId}/searchSettings`;
        if (String(process.env.NEXT_PUBLIC_ENV) === 'production') url = urlReplaceFirstSubdomain(url, siteId);
        const response = await get(url);
        return response;
    } catch (error) {
        throw error;
    }
};

export const update = async (siteId: string, data: SearchSettings): Promise<AxiosResponse<SearchSettings>> => {
    try {
        let url: string = `${process.env.NEXT_PUBLIC_CORE_API_V1}v1/core/sites/${siteId}/searchSettings`;
        if (String(process.env.NEXT_PUBLIC_ENV) === 'production') url = urlReplaceFirstSubdomain(url, siteId);
        const response = await put(url, { ...data });
        return response;
    } catch (error) {
        throw error;
    }
};
