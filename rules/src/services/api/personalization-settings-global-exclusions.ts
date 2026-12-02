import { get, post, patch } from '@/services/api/http';
import { urlReplaceFirstSubdomain } from '@/utils/url';
import { AxiosResponse, Params } from '@/services/api/http/types';
import { GlobalExclusions } from '@/models/PersonalizationSettingsGlobalExclusions';

export const getGlobalExclusionsSettings = async (siteId: string, params?: Params): Promise<AxiosResponse<{ globalExclusions: GlobalExclusions }>> => {
    try {
        let url: string = `${process.env.NEXT_PUBLIC_CORE_API_V1}v1/core/sites/${siteId}/personalizationSettings`;
        if (String(process.env.NEXT_PUBLIC_ENV) === 'production') url = urlReplaceFirstSubdomain(url, siteId);
        const response = await get(url, { ...params });
        return response;
    } catch (error) {
        throw error;
    }
};

export const updateGlobalExclusionsSettings = async (
    siteId: string,
    data: { globalExclusions: GlobalExclusions },
    params?: Params
): Promise<AxiosResponse<{ globalExclusions: GlobalExclusions }>> => {
    try {
        let url: string = `${process.env.NEXT_PUBLIC_CORE_API_V1}v1/core/sites/${siteId}/personalizationSettings`;
        if (String(process.env.NEXT_PUBLIC_ENV) === 'production') url = urlReplaceFirstSubdomain(url, siteId);
        const response = await patch(url, { ...data }, { ...params });
        return response;
    } catch (error) {
        throw error;
    }
};

export const createGlobalExclusionsSettings = async (
    siteId: string,
    data: { globalExclusions: GlobalExclusions }
): Promise<AxiosResponse<{ globalExclusions: GlobalExclusions }>> => {
    try {
        let url: string = `${process.env.NEXT_PUBLIC_CORE_API_V1}v1/core/sites/${siteId}/personalizationSettings`;
        if (String(process.env.NEXT_PUBLIC_ENV) === 'production') url = urlReplaceFirstSubdomain(url, siteId);
        const response = await post(url, { ...data });
        return response;
    } catch (error) {
        throw error;
    }
};
