// PROTOTYPE: new service for the banner library. Same shape as services/api/campaigns.ts.
import { get, post, put, del } from '@/services/api/http';
import { AxiosResponse } from '@/services/api/http/types';
import { Banner, BannerStats, BannerStatsPeriod, BannerStatsSummary, SaveBanner } from '@/models/Banner';

const baseUrl = (siteId: string) => `${process.env.NEXT_PUBLIC_CORE_API_V1}v1/core/sites/${siteId}/banners`;

export const getList = async (siteId: string): Promise<AxiosResponse<{ banners: Array<Banner> }>> => {
    try {
        const response = await get(baseUrl(siteId));
        return response;
    } catch (error) {
        throw error;
    }
};

export const create = async (siteId: string, data: SaveBanner): Promise<AxiosResponse<Banner>> => {
    try {
        const response = await post(baseUrl(siteId), { ...data });
        return response;
    } catch (error) {
        throw error;
    }
};

export const update = async (siteId: string, bannerId: number, data: SaveBanner): Promise<AxiosResponse<Banner>> => {
    try {
        const response = await put(`${baseUrl(siteId)}/${bannerId}`, { ...data });
        return response;
    } catch (error) {
        throw error;
    }
};

export const remove = async (siteId: string, bannerId: number): Promise<AxiosResponse<void>> => {
    try {
        const response = await del(`${baseUrl(siteId)}/${bannerId}`);
        return response;
    } catch (error) {
        throw error;
    }
};

// Impressions, clicks, orders and revenue over the last `period` days: per banner (the list's Performance columns)
// and for all banners together (the Performance summary above the list).
export const getStats = async (siteId: string, period: BannerStatsPeriod): Promise<AxiosResponse<{ period: BannerStatsPeriod; stats: Array<BannerStats>; summary: BannerStatsSummary }>> => {
    try {
        const response = await get(`${baseUrl(siteId)}/stats`, { period });
        return response;
    } catch (error) {
        throw error;
    }
};
