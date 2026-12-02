import { get, post, put } from '@/services/api/http';
import { urlReplaceFirstSubdomain } from '@/utils/url';
import { AxiosResponse } from '@/services/api/http/types';
import { SessionUsageLimit } from '@/models/SessionUsageLimit';
import { ConversationalSearch } from '@/models/ConversationalSearch';

export const getList = async (siteId: string): Promise<AxiosResponse<ConversationalSearch>> => {
    try {
        let url: string = `${process.env.NEXT_PUBLIC_CORE_API_V1}v1/core/sites/${siteId}/conversationalSearch`;
        if (String(process.env.NEXT_PUBLIC_ENV) === 'production') url = urlReplaceFirstSubdomain(url, siteId);
        const response = await get(url);
        return response;
    } catch (error) {
        throw error;
    }
};

export const getSessionUsageLimit = async (siteId: string): Promise<AxiosResponse<SessionUsageLimit>> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_SHOPPING_ASSISTANT_API_URL}admin/sites/${siteId}/quota`;
        const response = await get(url);
        return response;
    } catch (error) {
        throw error;
    }
};

export const create = async (
    siteId: string,
    data: ConversationalSearch): Promise<AxiosResponse<ConversationalSearch>> => {
    try {
        let url: string = `${process.env.NEXT_PUBLIC_CORE_API_V1}v1/core/sites/${siteId}/conversationalSearch`;
        if (String(process.env.NEXT_PUBLIC_ENV) === 'production') url = urlReplaceFirstSubdomain(url, siteId);
        const response = await post(url, { ...data });
        return response;
    } catch (error) {
        throw error;
    }
};

export const update = async (
    siteId: string,
    data: ConversationalSearch): Promise<AxiosResponse<ConversationalSearch>> => {
    try {
        let url: string = `${process.env.NEXT_PUBLIC_CORE_API_V1}v1/core/sites/${siteId}/conversationalSearch`;
        if (String(process.env.NEXT_PUBLIC_ENV) === 'production') url = urlReplaceFirstSubdomain(url, siteId);
        const response = await put(url, { ...data });
        return response;
    } catch (error) {
        throw error;
    }
};
