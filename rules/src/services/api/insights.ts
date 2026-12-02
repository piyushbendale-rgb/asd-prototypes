import { get, post } from '@/services/api/http';
import { InsightsHubByDay } from '@/models/InsightsHubByDay';
import { AxiosResponse, Params } from '@/services/api/http/types';
import { AccountSummaries, Audience } from '@/models/AccountSummaries';
import { SearchPerformanceByDay } from '@/models/SearchPerformanceByDay';
import { GoogleAnalyticsInsight } from '@/models/GoogleAnalyticsInsight';
import { CategoryPerformanceByDay } from '@/models/CategoryPerformanceByDay';
import { GoogleAnalyticsDailyRevenue } from '@/models/GoogleAnalyticsDailyRevenue';
import { PersonalizationPerformanceByDay } from '@/models/PersonalizationPerformanceByDay';

export const getTSAuthToken = async (siteId: string, trackingCode: string): Promise<{ status: number, data: { token: string | null } }> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_INSIGHTS_CORS_API_BASE_URL}v1/search-analytics/get-token`;
        const response = await post(url, { trackingCode }, { siteId });
        return response;
    } catch (error) {
        throw error;
    }
};

export const getSearchPerformanceByDay = async (params: Params): Promise<AxiosResponse<{ data: SearchPerformanceByDay }>> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_INSIGHTS_CORS_API_BASE_URL}v1/reports/dashboard/searchPerformanceByDay`;
        const response = await get(url, params);
        return response;
    } catch (error) {
        throw error;
    }
};

export const getPersonalizationPerformanceByDay = async (params: Params): Promise<AxiosResponse<{ data: PersonalizationPerformanceByDay }>> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_INSIGHTS_CORS_API_BASE_URL}v1/reports/dashboard/personalizationPerformanceByDay`;
        const response = await get(url, params);
        return response;
    } catch (error) {
        throw error;
    }
};

export const getCategoryPerformanceByDay = async (params: Params): Promise<AxiosResponse<{ data: CategoryPerformanceByDay }>> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_INSIGHTS_CORS_API_BASE_URL}v1/reports/dashboard/categoryPerformanceByDay`;
        const response = await get(url, params);
        return response;
    } catch (error) {
        throw error;
    }
};

export const getGoogleAnalyticsAccountSummaries = async (params: Params): Promise<AxiosResponse<{ data?: { AccountSummaries: Array<AccountSummaries> } }>> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_INSIGHTS_CORS_API_BASE_URL}v1/google-analytics-admin/accountSummaries`;
        const response = await get(url, params);
        return response;
    } catch (error) {
        throw error;
    }
};

export const getGoogleAnalyticsAudience = async (params: Params): Promise<AxiosResponse<{ data?: Audience }>> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_INSIGHTS_CORS_API_BASE_URL}v1/google-analytics-admin/audience`;
        const response = await get(url, params);
        return response;
    } catch (error) {
        throw error;
    }
};

export const getGoogleAnalyticsInsight = async (propertyId: string, params?: Params): Promise<AxiosResponse<{ data: GoogleAnalyticsInsight }>> => {
    try {
        const url = `${process.env.NEXT_PUBLIC_INSIGHTS_CORS_API_BASE_URL}v1/reports/google-analytics/${propertyId}/analyticsInsight`;
        const response = await get(url, { ...params, limit: 5000 });
        return response;
    } catch (error) {
        throw error;
    }
};

export const getGoogleAnalyticsDailyRevenue = async (propertyId: string, params?: Params): Promise<AxiosResponse<{ data: GoogleAnalyticsDailyRevenue }>> => {
    try {
        const url = `${process.env.NEXT_PUBLIC_INSIGHTS_CORS_API_BASE_URL}v1/reports/google-analytics/${propertyId}/dailyRevenue`;
        const response = await get(url, { ...params, limit: 5000 });
        return response;
    } catch (error) {
        throw error;
    }
};

export const getInsightsHubByDay = async (params?: Params): Promise<AxiosResponse<{ data: InsightsHubByDay }>> => {
    try {
        const url = `${process.env.NEXT_PUBLIC_INSIGHTS_CORS_API_BASE_URL}v1/reports/merchandising/insightsHubByDay`;
        const response = await get(url, { ...params });
        return response;
    } catch (error) {
        throw error;
    }
};

export const getDefaultCategory = async (params: Params): Promise<AxiosResponse<{ defaultCategoryName: string }>> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_INSIGHTS_CORS_API_BASE_URL}v1/reports/defaultCategoryName`;
        const response = await get(url, params);
        return response;
    } catch (error) {
        throw error;
    }
};
