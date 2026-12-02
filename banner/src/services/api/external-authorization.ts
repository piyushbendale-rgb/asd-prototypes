import { get, put, del, post } from '@/services/api/http';
import { ProviderResponse } from '@/models/ExternalAuthorization';
import { AxiosResponse, Params } from '@/services/api/http/types';

export const getSummary = async (siteId: string, provider?: string): Promise<AxiosResponse<Array<ProviderResponse>>> => {
    try {
        let url: string = `${process.env.NEXT_PUBLIC_CONSOLE_API_BASE_URL}externalauthorizations/summary?siteId=${siteId}`;
        if (provider) url += `&provider=${provider}`;
        const response = await get(url);
        return response;
    } catch (error) {
        throw error;
    }
};

export const getSummaryByProviderAccountId = async (params?: Params): Promise<AxiosResponse<Array<ProviderResponse>>> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_CONSOLE_API_BASE_URL}externalauthorizations/summary`;
        const response = await get(url, { ...params });
        return response;
    } catch (error) {
        throw error;
    }
};

export const update = async (authId: number, data: any): Promise<AxiosResponse<void>> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_CONSOLE_API_BASE_URL}externalauthorizations/update/${authId}`;
        const response = await put(url, { ...data });
        return response;
    } catch (error) {
        throw error;
    }
};

export const revoke = async (siteId: string, authId: number): Promise<AxiosResponse<void>> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_CONSOLE_API_BASE_URL}externalauthorizations/revoke/${authId}`;
        const response = await del(url, { siteId });
        return response;
    } catch (error) {
        throw error;
    }
};

export const authorize = async (data: any): Promise<AxiosResponse<{ authId: number, url: string }>> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_CONSOLE_API_BASE_URL}externalauthorizations/authorize`;
        const response = await post(url, { ...data });
        return response;
    } catch (error) {
        throw error;
    }
};

export const create = async (data: any): Promise<AxiosResponse<{ authId: number, url: string }>> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_CONSOLE_API_BASE_URL}externalauthorizations/create`;
        const response = await post(url, { ...data });
        return response;
    } catch (error) {
        throw error;
    }
};

export const verify = async (siteId: string, authId: number): Promise<AxiosResponse<void>> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_CONSOLE_API_BASE_URL}externalauthorizations/verify/${authId}`;
        const response = await post(url, { siteId });
        return response;
    } catch (error) {
        throw error;
    }
};
