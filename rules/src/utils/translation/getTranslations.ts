import { getFlattenedTranslations } from '@/utils/translation/getFlattenedTranslations';

export const getTranslations = async (locale: string) => {
    try {
        return getFlattenedTranslations(locale);
    } catch (error) {
        // eslint-disable-next-line no-console
        console.error('Error fetching data:', error);
        return null;
    }
};
