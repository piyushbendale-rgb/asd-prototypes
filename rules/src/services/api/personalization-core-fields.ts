import { get, put } from '@/services/api/http';
import { urlReplaceFirstSubdomain } from '@/utils/url';
import { AxiosResponse } from '@/services/api/http/types';
import { PersonalizationCoreFields } from '@/models/PersonalizationCoreFields';

export const getDetails = async (siteId: string): Promise<AxiosResponse<PersonalizationCoreFields>> => {
    try {
        let url: string = `${process.env.NEXT_PUBLIC_CORE_API_V1}v1/core/sites/${siteId}/personalizationCoreFields`;
        if (String(process.env.NEXT_PUBLIC_ENV) === 'production') url = urlReplaceFirstSubdomain(url, siteId);
        const response = await get(url);
        return response;
    } catch (error) {
        throw error;
    }
};

export const update = async (siteId: string, data: PersonalizationCoreFields): Promise<AxiosResponse<PersonalizationCoreFields>> => {
    try {
        let url: string = `${process.env.NEXT_PUBLIC_CORE_API_V1}v1/core/sites/${siteId}/personalizationCoreFields`;
        if (String(process.env.NEXT_PUBLIC_ENV) === 'production') url = urlReplaceFirstSubdomain(url, siteId);
        const response = await put(url, { ...data });
        return response;
    } catch (error) {
        throw error;
    }
};
