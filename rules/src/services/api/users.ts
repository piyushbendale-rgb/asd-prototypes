import { MfaType } from '@/enums/mfa-type';
import { User, UserManagement } from '@/models/User';
import { get, put, post, del } from '@/services/api/http';
import { AxiosResponse, Params } from '@/services/api/http/types';

export const getForId = async (userId: number): Promise<AxiosResponse<User>> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_CORE_API_SYS_V1}v1/core/users/${userId}`;
        const response = await get(url);
        return response;
    } catch (error) {
        throw error;
    }
};

export const getList = async (siteId: string, params?: Params): Promise<AxiosResponse<{ users: Array<User>, nextPageToken?: string | null }>> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_CORE_API_SYS_V1}v1/core/tmp/sites/${siteId}/users`;
        const response = await get(url, { ...params });
        return response;
    } catch (error) {
        throw error;
    }
};

export const getSiteUserForId = async (siteId: string, userId: number): Promise<AxiosResponse<User>> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_CORE_API_SYS_V1}v1/core/tmp/sites/${siteId}/users/${userId}`;
        const response = await get(url);
        return response;
    } catch (error) {
        throw error;
    }
};

export const create = async (siteId: string, data: UserManagement): Promise<AxiosResponse<User>> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_CORE_API_SYS_V1}v1/core/tmp/sites/${siteId}/users`;
        const response = await post(url, { ...data });
        return response;
    } catch (error) {
        throw error;
    }
};

export const update = async (siteId: string, userId: number, data: UserManagement): Promise<AxiosResponse<User>> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_CORE_API_SYS_V1}v1/core/tmp/sites/${siteId}/users/${userId}`;
        const response = await put(url, { ...data });
        return response;
    } catch (error) {
        throw error;
    }
};

export const remove = async (siteId: string, userId: number): Promise<AxiosResponse<void>> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_CORE_API_SYS_V1}v1/core/tmp/sites/${siteId}/users/${userId}`;
        const response = await del(url);
        return response;
    } catch (error) {
        throw error;
    }
};

export const updateMyAccountUser = async (data: UserManagement): Promise<AxiosResponse<User>> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_CORE_API_SYS_V1}v1/core/tmp/user`;
        const response = await put(url, { ...data });
        return response;
    } catch (error) {
        throw error;
    }
};

export const getMyAccountUser = async (): Promise<AxiosResponse<User>> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_CORE_API_SYS_V1}v1/core/tmp/user`;
        const response = await get(url);
        return response;
    } catch (error) {
        throw error;
    }
};

export const updateMFAType = async (mfa_types: MfaType[]): Promise<AxiosResponse<void>> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_AUTH_API_BASE_URL}/user/mfa`;
        const response = await put(url, { mfa_types });
        return response;
    } catch (error) {
        throw error;
    }
};
