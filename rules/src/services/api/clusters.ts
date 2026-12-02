import { Cluster } from '@/models/Cluster';
import { get, put } from '@/services/api/http';
import { urlReplaceFirstSubdomain } from '@/utils/url';
import { AxiosResponse } from '@/services/api/http/types';
import { ClusterDesignations } from '@/models/ClusterDesignations';

// CRUD operations
// site-agnostic list - siteId is only used for the production subdomain swap, it is not part of the path
export const getList = async (): Promise<AxiosResponse<{ clusters: Array<Cluster> }>> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_CORE_API_SYS_V1}v1/core/clusters`;
        const response = await get(url);
        return response;
    } catch (error) {
        throw error;
    }
};

export const getForSiteId = async (siteId: string): Promise<AxiosResponse<ClusterDesignations>> => {
    try {
        let url: string = `${process.env.NEXT_PUBLIC_CORE_API_V1}v1/core/sites/${siteId}/clusterDesignations`;
        if (String(process.env.NEXT_PUBLIC_ENV) === 'production') url = urlReplaceFirstSubdomain(url, siteId);
        const response = await get(url);
        return response;
    } catch (error) {
        throw error;
    }
};

export const update = async (siteId: string, data: ClusterDesignations): Promise<AxiosResponse<ClusterDesignations>> => {
    try {
        let url: string = `${process.env.NEXT_PUBLIC_CORE_API_V1}v1/core/sites/${siteId}/clusterDesignations`;
        if (String(process.env.NEXT_PUBLIC_ENV) === 'production') url = urlReplaceFirstSubdomain(url, siteId);
        const response = await put(url, { ...data });
        return response;
    } catch (error) {
        throw error;
    }
};
