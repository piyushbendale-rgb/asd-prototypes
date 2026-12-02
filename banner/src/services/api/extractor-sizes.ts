import { get } from '@/services/api/http';
import { ExtractorSizes } from '@/models/ExtractorSizes';
import { AxiosResponse, Params } from '@/services/api/http/types';

// CRUD operations
export const getListExtractorSizes = async (params?: Params): Promise<AxiosResponse<{ extractorSizes: Array<ExtractorSizes>, nextPageToken?: string | null }>> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_CORE_API_SYS_V1}v1/core/extractorSizes`;
        const response = await get(url, { ...params });
        return response;
    } catch (error) {
        throw error;
    }
};
