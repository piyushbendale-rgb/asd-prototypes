// PROTOTYPE: new service for the asset library. Same shape as services/api/banners.ts.
import { get, post, put, del } from '@/services/api/http';
import { AxiosResponse } from '@/services/api/http/types';
import { Asset, SaveAsset } from '@/models/Asset';

const baseUrl = (siteId: string) => `${process.env.NEXT_PUBLIC_CORE_API_V1}v1/core/sites/${siteId}/assets`;

export const getList = async (siteId: string): Promise<AxiosResponse<{ assets: Array<Asset> }>> => {
    try {
        const response = await get(baseUrl(siteId));
        return response;
    } catch (error) {
        throw error;
    }
};

export const create = async (siteId: string, data: SaveAsset): Promise<AxiosResponse<Asset>> => {
    try {
        const response = await post(baseUrl(siteId), { ...data });
        return response;
    } catch (error) {
        throw error;
    }
};

export const update = async (siteId: string, assetId: number, data: SaveAsset): Promise<AxiosResponse<Asset>> => {
    try {
        const response = await put(`${baseUrl(siteId)}/${assetId}`, { ...data });
        return response;
    } catch (error) {
        throw error;
    }
};

export const remove = async (siteId: string, assetId: number): Promise<AxiosResponse<void>> => {
    try {
        const response = await del(`${baseUrl(siteId)}/${assetId}`);
        return response;
    } catch (error) {
        throw error;
    }
};
