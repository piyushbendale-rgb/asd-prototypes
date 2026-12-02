import { get } from '@/services/api/http';
import { urlReplaceFirstSubdomain } from '@/utils/url';
import { MigratedResource } from '@/models/MigratedResource';
import { AxiosResponse, Params } from '@/services/api/http/types';

export const getList = async (siteId: string, params?: Params): Promise<AxiosResponse<{ migratedResources: Array<MigratedResource>, nextPageToken?: string | null }>> => {
    try {
        let url: string = `${process.env.NEXT_PUBLIC_CORE_API_V1}v1/core/sites/${siteId}/migratedResources`;
        if (String(process.env.NEXT_PUBLIC_ENV) === 'production') url = urlReplaceFirstSubdomain(url, siteId);
        const response = await get(url, { ...params });
        return response;
    } catch (error) {
        throw error;
    }
};
