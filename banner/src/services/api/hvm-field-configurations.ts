import { del, get, post, put } from '@/services/api/http';
import { AxiosResponse } from '@/services/api/http/types';
import { HVMFieldConfigurations } from '@/models/HVMFieldConfigurations';

export const getList = async (siteId: string): Promise<AxiosResponse<HVMFieldConfigurations[]>> => {
    try {
        //TODO: Later add proper provision to support the pagesize in frame work
        const url: string = `${process.env.NEXT_PUBLIC_CORE_API_BASE_URL}${siteId}/hvmfieldconfigurations?pageSize=30`;
        const response = await get(url);
        return response;
    } catch (error) {
        throw error;
    }
};

export const create = async (siteId: string, data: HVMFieldConfigurations): Promise<AxiosResponse<HVMFieldConfigurations>> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_CORE_API_BASE_URL}${siteId}/hvmfieldconfigurations`;
        const response = await post(url, { ...data });
        return response;
    } catch (error) {
        throw error;
    }
};

export const update = async (siteId: string, HVMFieldConfigurationsId: number, data: HVMFieldConfigurations): Promise<AxiosResponse<HVMFieldConfigurations>> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_CORE_API_BASE_URL}${siteId}/hvmfieldconfigurations/${HVMFieldConfigurationsId}`;
        const response = await put(url, { ...data });
        return response;
    } catch (error) {
        throw error;
    }
};

export const remove = async (siteId: string, HVMFieldConfigurationsId: number): Promise<AxiosResponse<void>> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_CORE_API_BASE_URL}${siteId}/hvmfieldconfigurations/${HVMFieldConfigurationsId}`;
        const response = await del(url);
        return response;
    } catch (error) {
        throw error;
    }
};

export const reorder = async (siteId: string, data: Array<number>): Promise<AxiosResponse<{ [key: string]: number }>> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_CORE_API_BASE_URL}${siteId}/hvmfieldconfigurations:reorder`;
        const response = await post(url, data);
        return response;
    } catch (error) {
        throw error;
    }
};
