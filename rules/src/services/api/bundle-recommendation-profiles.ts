import { urlReplaceFirstSubdomain } from '@/utils/url';
import { get, post, put, del } from '@/services/api/http';
import { AxiosResponse, Params } from '@/services/api/http/types';
import { BundleRecommendationProfile } from '@/models/BundleRecommendationProfiles';

export const getList = async (siteId: string, params?: Params): Promise<AxiosResponse<{ profiles: Array<BundleRecommendationProfile>, nextPageToken?: string | null }>> => {
    let url: string = `${process.env.NEXT_PUBLIC_CORE_API_V1}v1/core/sites/${siteId}/bundleRecommendationProfiles`;
    if (String(process.env.NEXT_PUBLIC_ENV) === 'production') url = urlReplaceFirstSubdomain(url, siteId);
    const response = await get(url, { ...params });
    return response;
};

export const create = async (siteId: string, data: BundleRecommendationProfile): Promise<AxiosResponse<BundleRecommendationProfile>> => {
    try {
        let url: string = `${process.env.NEXT_PUBLIC_CORE_API_V1}v1/core/sites/${siteId}/bundleRecommendationProfiles`;
        if (String(process.env.NEXT_PUBLIC_ENV) === 'production') url = urlReplaceFirstSubdomain(url, siteId);
        const response = await post(url, { ...data });
        return response;
    } catch (error) {
        throw error;
    }
};

export const update = async (
    siteId: string,
    data: BundleRecommendationProfile): Promise<AxiosResponse<BundleRecommendationProfile>> => {
    try {
        let url: string = `${process.env.NEXT_PUBLIC_CORE_API_V1}v1/core/sites/${siteId}/bundleRecommendationProfiles/${data.id}`;
        if (String(process.env.NEXT_PUBLIC_ENV) === 'production') url = urlReplaceFirstSubdomain(url, siteId);
        const response = await put(url, { ...data });
        return response;
    } catch (error) {
        throw error;
    }
};

export const remove = async (siteId: string, recsId: number): Promise<AxiosResponse<void>> => {
    try {
        let url: string = `${process.env.NEXT_PUBLIC_CORE_API_V1}v1/core/sites/${siteId}/bundleRecommendationProfiles/${recsId}`;
        if (String(process.env.NEXT_PUBLIC_ENV) === 'production') url = urlReplaceFirstSubdomain(url, siteId);
        const response = await del(url);
        return response;
    } catch (error) {
        throw error;
    }
};

export const createMany = async (siteId: string, profiles: BundleRecommendationProfile[]): Promise<AxiosResponse<{ [key: string]: number }>> => {
    try {
        let url: string = `${process.env.NEXT_PUBLIC_CORE_API_V1}v1/core/sites/${siteId}/bundleRecommendationProfiles:batchCreate`;
        if (String(process.env.NEXT_PUBLIC_ENV) === 'production') url = urlReplaceFirstSubdomain(url, siteId);
        const response = await post(url, profiles);
        return response;
    } catch (error) {
        throw error;
    }
};
