import { post } from '@/services/api/http';
import { AxiosResponse } from '@/services/api/http/types';
import { BigCommerceEtlChannel } from '@/models/BigCommerceEtlChannel';

export const getBigCommerceEtlConfigurations = async (configName: string, data: any):
    Promise<AxiosResponse<
        { [key: string]: BigCommerceEtlChannel[] }
    >> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_CONSOLE_API_BASE_URL}connector/bigcommerce/${configName}`;
        const response = await post(url, { ...data });
        return response;
    } catch (error) {
        throw error;
    }
};
