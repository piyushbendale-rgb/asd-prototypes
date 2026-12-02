import { get } from '@/services/api/http';
import { Currencies } from '@/models/Currencies';
import { AxiosResponse } from '@/services/api/http/types';

export const getList = async (): Promise<AxiosResponse<{ currencies: Array<Currencies>, nextPageToken?: string }>> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_CORE_API_SYS_V1}v1/core/currencies?pageSize=1000`;
        const response = await get(url);
        return response;
    } catch (error) {
        throw error;
    }
};
