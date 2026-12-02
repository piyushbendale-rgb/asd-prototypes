import { get, post } from '@/services/api/http';
import { AxiosResponse, Params } from '@/services/api/http/types';
import { AdobeCommerceEtlStore } from '@/models/AdobeCommerceEtlStore';
import { AdobeCommerceEtlVersion } from '@/models/AdobeCommerceEtlVersion';

export const getAdobeCommerceEtlConfigurations = async (configName: string, data: any):
    Promise<AxiosResponse<AdobeCommerceEtlStore[] | AdobeCommerceEtlVersion>> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_CONSOLE_API_BASE_URL}connector/magento/${configName}`;
        const response = await post(url, { ...data });
        return response;
    } catch (error) {
        throw error;
    }
};

export const confirmAdobeCommerceActivation = async (params?: Params): Promise<boolean> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_CONSOLE_API_BASE_URL}connector/magento/activation-status`;
        await get(url, params);
        return true;
    } catch (error) {
        return false;
    }
};

export const getAdobeCommerceAccessToken = async (data: { siteId: string, oauth_consumer_key: string, success_callback: string }): Promise<AxiosResponse<{
    base_url: string,
    consumer_key: string,
    consumer_secret: string,
    access_token: string,
    access_token_secret: string
}>> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_CONSOLE_API_BASE_URL}connector/magento/generate-token`;
        const response = await post(url, { ...data });
        return response;
    } catch (error) {
        throw error;
    }
};
