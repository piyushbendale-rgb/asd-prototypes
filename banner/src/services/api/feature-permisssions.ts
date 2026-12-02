import { get, put, post } from '@/services/api/http';
import { urlReplaceFirstSubdomain } from '@/utils/url';
import { FeaturePermission } from '@/models/FeaturePermission';
import { AxiosResponse, Params } from '@/services/api/http/types';
import FeaturePermissionName from '@/enums/feature-permission-name';

export const getList = async (siteId: string, params?: Params): Promise<AxiosResponse<{ featurePermissions: Array<FeaturePermission>, nextPageToken?: string | null }>> => {
    try {
        let url: string = `${process.env.NEXT_PUBLIC_CORE_API_V1}v1/core/sites/${siteId}/featurePermissions`;
        if (String(process.env.NEXT_PUBLIC_ENV) === 'production') url = urlReplaceFirstSubdomain(url, siteId);
        const response = await get(url, { ...params });
        return response;
    } catch (error) {
        throw error;
    }
};

export const create = async (siteId: string, data: FeaturePermission): Promise<AxiosResponse<FeaturePermission>> => {
    try {
        let url: string = `${process.env.NEXT_PUBLIC_CORE_API_V1}v1/core/sites/${siteId}/featurePermissions`;
        if (String(process.env.NEXT_PUBLIC_ENV) === 'production') url = urlReplaceFirstSubdomain(url, siteId);
        const response = await post(url, { ...data });
        return response;
    } catch (error) {
        throw error;
    }
};

export const update = async (siteId: string, name: FeaturePermissionName, data: { enabled: boolean }): Promise<AxiosResponse<FeaturePermission>> => {
    try {
        let url: string = `${process.env.NEXT_PUBLIC_CORE_API_V1}v1/core/sites/${siteId}/featurePermissions/${name}`;
        if (String(process.env.NEXT_PUBLIC_ENV) === 'production') url = urlReplaceFirstSubdomain(url, siteId);
        const response = await put(url, { ...data });
        return response;
    } catch (error) {
        throw error;
    }
};
