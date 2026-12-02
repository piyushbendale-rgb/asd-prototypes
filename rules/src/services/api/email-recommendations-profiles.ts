import { urlReplaceFirstSubdomain } from '@/utils/url';
import { get, post, put, del } from '@/services/api/http';
import { AxiosResponse, Params } from '@/services/api/http/types';
import { EmailRecommendationProfile } from '@/models/EmailRecommendationProfiles';

export const getList = async (siteId: string, params?: Params): Promise<AxiosResponse<{ profiles: Array<EmailRecommendationProfile>, nextPageToken?: string | null }>> => {
    let url: string = `${process.env.NEXT_PUBLIC_CORE_API_V1}v1/core/sites/${siteId}/emailRecommendationProfiles`;
    if (String(process.env.NEXT_PUBLIC_ENV) === 'production') url = urlReplaceFirstSubdomain(url, siteId);
    const response = await get(url, { ...params });
    return response;
};

export const create = async (siteId: string, data: Omit<EmailRecommendationProfile, 'messagingProviderSyncedAt'>): Promise<AxiosResponse<EmailRecommendationProfile>> => {
    try {
        let url: string = `${process.env.NEXT_PUBLIC_CORE_API_V1}v1/core/sites/${siteId}/emailRecommendationProfiles`;
        if (String(process.env.NEXT_PUBLIC_ENV) === 'production') url = urlReplaceFirstSubdomain(url, siteId);
        const response = await post(url, { ...data });
        return response;
    } catch (error) {
        throw error;
    }
};

export const update = async (
    siteId: string,
    data: Omit<EmailRecommendationProfile, 'messagingProviderSyncedAt'>): Promise<AxiosResponse<EmailRecommendationProfile>> => {
    try {
        let url: string = `${process.env.NEXT_PUBLIC_CORE_API_V1}v1/core/sites/${siteId}/emailRecommendationProfiles/${data.id}`;
        if (String(process.env.NEXT_PUBLIC_ENV) === 'production') url = urlReplaceFirstSubdomain(url, siteId);
        const response = await put(url, { ...data });
        return response;
    } catch (error) {
        throw error;
    }
};

export const remove = async (siteId: string, recsId: number): Promise<AxiosResponse<void>> => {
    try {
        let url: string = `${process.env.NEXT_PUBLIC_CORE_API_V1}v1/core/sites/${siteId}/emailRecommendationProfiles/${recsId}`;
        if (String(process.env.NEXT_PUBLIC_ENV) === 'production') url = urlReplaceFirstSubdomain(url, siteId);
        const response = await del(url);
        return response;
    } catch (error) {
        throw error;
    }
};

export const uploadTemplate = async (
    siteId: string,
    username: string,
    password: string,
    recommendationProfile: EmailRecommendationProfile): Promise<AxiosResponse<void>> => {
    const payload = {
        layoutSettings: recommendationProfile?.layoutSettings,
        tag: recommendationProfile?.tag,
        credentials: {
            username: username,
            password: password
        },
    };
    try {
        const url: string = `${process.env.NEXT_PUBLIC_BOOST_CONFIG_ADMIN_API}marketing-automation/${siteId}/dotdigital/v2/upload-template`;
        const response = await post(url, payload, undefined, undefined, { skipIncludeCredentials: true });
        return response;
    } catch (error) {
        throw error;
    }
};
