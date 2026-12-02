import { get, post, put, del } from '@/services/api/http';
import { AxiosResponse } from '@/services/api/http/types';
import { Badge, Location, Template } from '@/models/Badge';

export const getList = async (siteId: string): Promise<AxiosResponse<Badge[]>> => {
    const url: string = `${process.env.NEXT_PUBLIC_CORE_API_BASE_URL}${siteId}/badges`;
    const response = await get(url);
    return response;
};

export const create = async (
    siteId: string,
    data: Omit<Badge, 'id'>): Promise<AxiosResponse<{ id: number }>> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_CORE_API_BASE_URL}${siteId}/badges`;
        const response = await post(url, { ...data });
        return response;
    } catch (error) {
        throw error;
    }
};

export const update = async (
    siteId: string,
    data: Badge): Promise<AxiosResponse<void>> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_CORE_API_BASE_URL}${siteId}/badges/${data.id}`;
        const response = await put(url, { ...data });
        return response;
    } catch (error) {
        throw error;
    }
};

export const reorder = async (
    siteId: string,
    newOrder: number[],
    location: string): Promise<AxiosResponse<void>> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_CORE_API_BASE_URL}${siteId}/badges:reorder`;
        const response = await post(url, { badgeIds: newOrder, location });
        return response;
    } catch (error) {
        throw error;
    }
};

export const remove = async (siteId: string, badgeId: number): Promise<AxiosResponse<void>> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_CORE_API_BASE_URL}${siteId}/badges/${badgeId}`;
        const response = await del(url);
        return response;
    } catch (error) {
        throw error;
    }
};

export const getTemplates = async (siteId: string): Promise<AxiosResponse<Template[]>> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_CORE_API_BASE_URL}${siteId}/badges/templates`;
        const response = await get(url);
        return response;
    } catch (error) {
        throw error;
    };
};

export const getLocations = async (siteId: string): Promise<AxiosResponse<{ id: number, locations: Location }[]>> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_CORE_API_BASE_URL}${siteId}/badges/locations`;
        const response = await get(url);
        return response;
    } catch (error) {
        throw error;
    };
};

export const linkBadgeLocation = async (siteId: string, locationId: number): Promise<AxiosResponse<void>> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_CORE_API_BASE_URL}${siteId}/badges/locations/${locationId}:link`;
        const response = await post(url);
        return response;
    } catch (error) {
        throw error;
    };
};

