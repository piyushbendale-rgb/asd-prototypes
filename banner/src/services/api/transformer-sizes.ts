import { get } from '@/services/api/http';
import { TransformerSizes } from '@/models/TransformerSizes';
import { AxiosResponse, Params } from '@/services/api/http/types';

// CRUD operations
export const getListTransformerSizes = async (params?: Params): Promise<AxiosResponse<{ transformerSizes: Array<TransformerSizes>, nextPageToken?: string | null }>> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_CORE_API_SYS_V1}v1/core/transformerSizes`;
        const response = await get(url, { ...params });
        return response;
    } catch (error) {
        throw error;
    }
};
