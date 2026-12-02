import { get } from '@/services/api/http';
import { AxiosResponse } from '@/services/api/http/types';
import { Translations } from '@/store/translations/translation-types';

export const getTranslations = async (locale: string): Promise<AxiosResponse<Translations>> => {
    try {
        const url: string = `/api/translations/${locale}`; //This api call will be replaced with cached CDN for CMS translation call
        const response = await get(url);
        return response;
    } catch (error) {
        throw error;
    }
};
