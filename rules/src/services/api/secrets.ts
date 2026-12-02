import { Secret } from '@/models/Secret';
import { get } from '@/services/api/http';
import { SecretKey } from '@/enums/SecretKey';
import { urlReplaceFirstSubdomain } from '@/utils/url';
import { AxiosResponse } from '@/services/api/http/types';

export const getSecret = async (siteId: string, key: SecretKey): Promise<AxiosResponse<Secret>> => {
    try {
        let url: string = `${process.env.NEXT_PUBLIC_CORE_API_V1}v1/core/sites/${siteId}/secrets/${key}`;
        if (String(process.env.NEXT_PUBLIC_ENV) === 'production') url = urlReplaceFirstSubdomain(url, siteId);
        const response = await get(url);
        return response;
    } catch (error) {
        throw error;
    }
};
