import { get } from '@/services/api/http';
import { PriorityTypesResponse } from '@/models/PriorityType';
import { AxiosResponse, Params } from '@/services/api/http/types';

export const getPriorityTypes = async (params?: Params): Promise<AxiosResponse<PriorityTypesResponse>> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_CONSOLE_API_BASE_URL}website/priority-types`;
        const response = await get(url, params);
        return response;
    } catch (error) {
        throw error;
    }
};
