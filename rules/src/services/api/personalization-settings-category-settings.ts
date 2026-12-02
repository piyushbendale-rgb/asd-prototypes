import { get, post, patch } from '@/services/api/http';
import { urlReplaceFirstSubdomain } from '@/utils/url';
import { AxiosResponse, Params } from '@/services/api/http/types';
import { IgnoredCategories } from '@/models/PersonalizationSettingsCategorySettings';

export const getCategorySettingsSettings = async (siteId: string, params?: Params): Promise<AxiosResponse<{ ignoredCategories: IgnoredCategories }>> => {
    try {
        let url: string = `${process.env.NEXT_PUBLIC_CORE_API_V1}v1/core/sites/${siteId}/personalizationSettings`;
        if (String(process.env.NEXT_PUBLIC_ENV) === 'production') url = urlReplaceFirstSubdomain(url, siteId);
        const response = await get(url, { ...params });
        return response;
    } catch (error) {
        throw error;
    }
};

export const updateCategorySettingsSettings = async (
    siteId: string,
    data: { ignoredCategories: IgnoredCategories },
    params?: Params
): Promise<AxiosResponse<{ ignoredCategories: IgnoredCategories }>> => {
    try {
        let url: string = `${process.env.NEXT_PUBLIC_CORE_API_V1}v1/core/sites/${siteId}/personalizationSettings`;
        if (String(process.env.NEXT_PUBLIC_ENV) === 'production') url = urlReplaceFirstSubdomain(url, siteId);
        const response = await patch(url, { ...data }, { ...params });
        return response;
    } catch (error) {
        throw error;
    }
};

export const createCategorySettingsSettings = async (
    siteId: string,
    data: { ignoredCategories: IgnoredCategories }
): Promise<AxiosResponse<{ ignoredCategories: IgnoredCategories }>> => {
    try {
        let url: string = `${process.env.NEXT_PUBLIC_CORE_API_V1}v1/core/sites/${siteId}/personalizationSettings`;
        if (String(process.env.NEXT_PUBLIC_ENV) === 'production') url = urlReplaceFirstSubdomain(url, siteId);
        const response = await post(url, { ...data });
        return response;
    } catch (error) {
        throw error;
    }
};
