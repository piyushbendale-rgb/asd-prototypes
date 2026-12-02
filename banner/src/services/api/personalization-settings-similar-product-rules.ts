import { get, post, patch } from '@/services/api/http';
import { urlReplaceFirstSubdomain } from '@/utils/url';
import { AxiosResponse, Params } from '@/services/api/http/types';
import { SimilarProductRules, UpsellFilterSettings } from '@/models/PersonalizationSettingsSimilarProductRules';

export const getSimilarProductRulesSettings = async (siteId: string, params?: Params): Promise<AxiosResponse<
    {
        similarProductRules: SimilarProductRules;
        upsellFilterEnabled: boolean;
    }
>> => {
    try {
        let url: string = `${process.env.NEXT_PUBLIC_CORE_API_V1}v1/core/sites/${siteId}/personalizationSettings`;
        if (String(process.env.NEXT_PUBLIC_ENV) === 'production') url = urlReplaceFirstSubdomain(url, siteId);
        const response = await get(url, { ...params });
        return response;
    } catch (error) {
        throw error;
    }
};

export const updateSimilarProductRulesSettings = async (
    siteId: string,
    data: { similarProductRules: SimilarProductRules },
    params?: Params
): Promise<AxiosResponse<{ similarProductRules: SimilarProductRules }
>> => {
    try {
        let url: string = `${process.env.NEXT_PUBLIC_CORE_API_V1}v1/core/sites/${siteId}/personalizationSettings`;
        if (String(process.env.NEXT_PUBLIC_ENV) === 'production') url = urlReplaceFirstSubdomain(url, siteId);
        const response = await patch(url, { ...data }, { ...params });
        return response;
    } catch (error) {
        throw error;
    }
};

export const createSimilarProductRulesSettings = async (
    siteId: string,
    data: { similarProductRules: SimilarProductRules }
): Promise<AxiosResponse<{ similarProductRules: SimilarProductRules }
>> => {
    try {
        let url: string = `${process.env.NEXT_PUBLIC_CORE_API_V1}v1/core/sites/${siteId}/personalizationSettings`;
        if (String(process.env.NEXT_PUBLIC_ENV) === 'production') url = urlReplaceFirstSubdomain(url, siteId);
        const response = await post(url, { ...data });
        return response;
    } catch (error) {
        throw error;
    }
};

export const updateUpsellFilterSettings = async (
    siteId: string,
    data: { upsellFilterEnabled: boolean },
    params?: Params): Promise<AxiosResponse<{ upsellFilterEnabled: UpsellFilterSettings['upsellFilterEnabled'] }
    >> => {
    try {
        let url: string = `${process.env.NEXT_PUBLIC_CORE_API_V1}v1/core/sites/${siteId}/personalizationSettings`;
        if (String(process.env.NEXT_PUBLIC_ENV) === 'production') url = urlReplaceFirstSubdomain(url, siteId);
        const response = await patch(url, { ...data }, { ...params });
        return response;
    } catch (error) {
        throw error;
    }
};

export const createUpsellFilterSettings = async (
    siteId: string,
    data: { upsellFilterEnabled: boolean }
): Promise<AxiosResponse<{ upsellFilterEnabled: UpsellFilterSettings['upsellFilterEnabled'] }>> => {
    try {
        let url: string = `${process.env.NEXT_PUBLIC_CORE_API_V1}v1/core/sites/${siteId}/personalizationSettings`;
        if (String(process.env.NEXT_PUBLIC_ENV) === 'production') url = urlReplaceFirstSubdomain(url, siteId);
        const response = await post(url, { ...data });
        return response;
    } catch (error) {
        throw error;
    }
};
