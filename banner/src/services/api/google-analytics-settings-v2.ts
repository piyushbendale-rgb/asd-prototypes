import { get, post, put } from '@/services/api/http';
import { urlReplaceFirstSubdomain } from '@/utils/url';
import { AxiosResponse } from '@/services/api/http/types';
import { GoogleAnalyticsSettingsV2 } from '@/models/GoogleAnalyticsSettingsV2';

export const getForSiteId = async (siteId: string): Promise<AxiosResponse<GoogleAnalyticsSettingsV2>> => {
    try {
        let url: string = `${process.env.NEXT_PUBLIC_CORE_API_V1}v1/core/sites/${siteId}/googleAnalyticsSettings/v2`;
        if (String(process.env.NEXT_PUBLIC_ENV) === 'production') url = urlReplaceFirstSubdomain(url, siteId);
        const response = await get(url);
        return response;
    } catch (error) {
        throw error;
    }
};

export const create = async (siteId: string, data: GoogleAnalyticsSettingsV2): Promise<AxiosResponse<GoogleAnalyticsSettingsV2>> => {
    try {
        let url: string = `${process.env.NEXT_PUBLIC_CORE_API_V1}v1/core/sites/${siteId}/googleAnalyticsSettings/v2`;
        if (String(process.env.NEXT_PUBLIC_ENV) === 'production') url = urlReplaceFirstSubdomain(url, siteId);
        const response = await post(url, { ...data });
        return response;
    } catch (error) {
        throw error;
    }
};

export const update = async (siteId: string, data: GoogleAnalyticsSettingsV2): Promise<AxiosResponse<GoogleAnalyticsSettingsV2>> => {
    try {
        let url: string = `${process.env.NEXT_PUBLIC_CORE_API_V1}v1/core/sites/${siteId}/googleAnalyticsSettings/v2`;
        if (String(process.env.NEXT_PUBLIC_ENV) === 'production') url = urlReplaceFirstSubdomain(url, siteId);
        const response = await put(url, { ...data });
        return response;
    } catch (error) {
        throw error;
    }
};
