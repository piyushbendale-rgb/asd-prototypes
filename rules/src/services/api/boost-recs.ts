import { post } from '@/services/api/http';
import { prependSubdomain } from '@/utils/url';
import { AxiosResponse } from '@/services/api/http/types';
import { RecommendationProductResponse, RecommendProductRequestBody } from '@/models/SiteRecommendationProfiles';

export const getRecommendedProducts = async (siteId: string, data: RecommendProductRequestBody): Promise<AxiosResponse<RecommendationProductResponse[]>> => {
    try {
        let url = `${process.env.NEXT_PUBLIC_BOOST_CONFIG_ADMIN_GATEWAY}v1/recommend`;
        url = prependSubdomain(url, siteId);
        const response = await post(url, { ...data }, undefined, undefined, { skipIncludeCredentials: true });
        return response;
    } catch (error) {
        throw error;
    }
};
