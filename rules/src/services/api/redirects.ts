import { Redirects } from '@/models/Redirects';
import { urlReplaceFirstSubdomain } from '@/utils/url';
import { get, post, put, del } from '@/services/api/http';
import { AxiosResponse, Params } from '@/services/api/http/types';

export const getList = async (siteId: string, params?: Params): Promise<AxiosResponse<{ redirects: Array<Redirects>, nextPageToken?: string | null }>> => {
    try {
        let url: string = `${process.env.NEXT_PUBLIC_CORE_API_V1}v1/core/sites/${siteId}/redirects`;
        if (String(process.env.NEXT_PUBLIC_ENV) === 'production') url = urlReplaceFirstSubdomain(url, siteId);
        const response = await get(url, { ...params });
        return response;
    } catch (error) {
        throw error;
    }
};

export const getForId = async (siteId: string, redirectId: string): Promise<AxiosResponse<Redirects>> => {
    try {
        // redirectId arrives already URL encoded from the callers - a redirect id is the redirect URL itself
        let url: string = `${process.env.NEXT_PUBLIC_CORE_API_V1}v1/core/sites/${siteId}/redirects/${redirectId}`;
        if (String(process.env.NEXT_PUBLIC_ENV) === 'production') url = urlReplaceFirstSubdomain(url, siteId);
        const response = await get(url);
        return response;
    } catch (error) {
        throw error;
    }
};

export const create = async (siteId: string, data: Redirects): Promise<AxiosResponse<Redirects>> => {
    try {
        let url: string = `${process.env.NEXT_PUBLIC_CORE_API_V1}v1/core/sites/${siteId}/redirects`;
        if (String(process.env.NEXT_PUBLIC_ENV) === 'production') url = urlReplaceFirstSubdomain(url, siteId);
        const response = await post(url, { ...data });
        return response;
    } catch (error) {
        throw error;
    }
};

export const update = async (siteId: string, redirectId: string, data: Redirects): Promise<AxiosResponse<Redirects>> => {
    try {
        // redirectId arrives already URL encoded from the callers - a redirect id is the redirect URL itself
        let url: string = `${process.env.NEXT_PUBLIC_CORE_API_V1}v1/core/sites/${siteId}/redirects/${redirectId}`;
        if (String(process.env.NEXT_PUBLIC_ENV) === 'production') url = urlReplaceFirstSubdomain(url, siteId);
        const response = await put(url, { ...data });
        return response;
    } catch (error) {
        throw error;
    }
};

export const remove = async (siteId: string, redirectId: string): Promise<AxiosResponse<void>> => {
    try {
        // redirectId arrives already URL encoded from the callers - a redirect id is the redirect URL itself
        let url: string = `${process.env.NEXT_PUBLIC_CORE_API_V1}v1/core/sites/${siteId}/redirects/${redirectId}`;
        if (String(process.env.NEXT_PUBLIC_ENV) === 'production') url = urlReplaceFirstSubdomain(url, siteId);
        const response = await del(url);
        return response;
    } catch (error) {
        throw error;
    }
};

// TODO: To be evaluated later for GET call need and artifical lag for batch calls -
// the batch endpoint replies with an empty body, so callers still have to re-read the list afterwards
export const createMany = async (siteId: string, data: Redirects[]): Promise<AxiosResponse<void>> => {
    try {
        let url: string = `${process.env.NEXT_PUBLIC_CORE_API_V1}v1/core/sites/${siteId}/redirects:batchCreate`;
        if (String(process.env.NEXT_PUBLIC_ENV) === 'production') url = urlReplaceFirstSubdomain(url, siteId);
        const response = await post(url, data);
        return response;
    } catch (error) {
        throw error;
    }
};
