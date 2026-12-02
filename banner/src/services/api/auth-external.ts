import { post } from '@/services/api/http';
import { AxiosResponse } from '@/services/api/http/types';

export const getThoughtspotToken = async (siteId: string): Promise<AxiosResponse> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_AUTH_API_BASE_URL}/external/${siteId}/thoughtspot`;
        const response = await post(url);
        return response;
    } catch (error) {
        throw error;
    }
};

export const generatePeronslizationBoostAPIToken = async (): Promise<AxiosResponse> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_AUTH_API_BASE_URL}/external/personalization`;
        const response = await post(url);
        return response;
    } catch (error) {
        throw error;
    }
};

export const getShopifyAccessToken = async (data: { code: string, shop: string }): Promise<AxiosResponse> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_AUTH_API_BASE_URL}/external/shopify`;
        const response = await post(url, { ...data });
        return response;
    } catch (error) {
        throw error;
    }
};
