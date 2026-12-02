import { get, post } from '@/services/api/http';
import { ShopifyEtlBlog } from '@/models/ShopifyEtlBlog';
import { ShopifyEtlLocale } from '@/models/ShopifyEtlLocale';
import { ShopifyEtlAppInfo } from '@/models/ShopifyEtlAppInfo';
import { ShopifyEtlLocation } from '@/models/ShopifyEtlLocation';
import { ShopifyEtlShopInfo } from '@/models/ShopifyEtlShopInfo';
import { AxiosResponse, Params } from '@/services/api/http/types';
import { MetaFieldDefinitions } from '@/models/MetaFieldDefinitions';
import { ShopifyEtlPublication } from '@/models/ShopifyEtlPublication';

export const getShopifyEtlConfigurations = async (configName: string, data: any):
    Promise<AxiosResponse<
        { [key: string]: ShopifyEtlPublication[] | ShopifyEtlBlog[] | ShopifyEtlLocale[] | ShopifyEtlLocation[] | ShopifyEtlAppInfo | ShopifyEtlShopInfo }
    >> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_CONSOLE_API_BASE_URL}connector/shopify/${configName}`;
        const response = await post(url, { ...data });
        return response;
    } catch (error) {
        throw error;
    }
};

export const getShopifyEtlScopes = async (params: Params): Promise<AxiosResponse<{ resolved_scopes: string[] }>> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_CONSOLE_API_BASE_URL}connector/shopify/scopes`;
        const response = await get(url, params);
        return response;
    } catch (error) {
        throw error;
    }
};

export const getShopifyAPIVersions = async (params?: Params): Promise<AxiosResponse<{ defaultApiVersion: string, apiVersions: string[] }>> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_CONSOLE_API_BASE_URL}connector/shopify/api-versions`;
        const response = await get(url, params);
        return response;
    } catch (error) {
        throw error;
    }
};

export const getShopifyEtlAuthorizationUrl = async (data: any): Promise<AxiosResponse<{ authorization_url: string }>> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_CONSOLE_API_BASE_URL}connector/shopify/scopes/generateAuthorizedUrl`;
        const response = await post(url, { ...data });
        return response;
    } catch (error) {
        throw error;
    }
};

export const createShopifyEtlWebPixel = async (data: any): Promise<AxiosResponse<{ id: string }>> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_CONSOLE_API_BASE_URL}connector/shopify/webpixel/create`;
        const response = await post(url, { ...data });
        return response;
    } catch (error) {
        throw error;
    }
};

export const deleteShopifyEtlWebPixel = async (data: any): Promise<AxiosResponse<{ id: string }>> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_CONSOLE_API_BASE_URL}connector/shopify/webpixel/delete`;
        const response = await post(url, { ...data });
        return response;
    } catch (error) {
        throw error;
    }
};

export const createShopifyStoreFront = async (data: any): Promise<AxiosResponse<{ id: string, settings: { accessToken: string } }>> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_CONSOLE_API_BASE_URL}connector/shopify/storefronttoken/create`;
        const response = await post(url, { ...data });
        return response;
    } catch (error) {
        throw error;
    }
};

export const deleteShopifyStoreFront = async (data: any): Promise<AxiosResponse<{ id: string }>> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_CONSOLE_API_BASE_URL}connector/shopify/storefronttoken/delete`;
        const response = await post(url, { ...data });
        return response;
    } catch (error) {
        throw error;
    }
};

export const getMetaFieldDefinitions = async (params?: Params): Promise<AxiosResponse<MetaFieldDefinitions>> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_CONSOLE_API_BASE_URL}connector/shopify/metafield-definitions`;
        const response = await get(url, params);
        return response;
    } catch (error) {
        throw error;
    }
};
