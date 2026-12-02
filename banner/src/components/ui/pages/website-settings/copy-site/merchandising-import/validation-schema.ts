import * as Yup from 'yup';
import { Translations } from '@/store/translations/translation-types';

export const validationSchema = (translations: Partial<Translations>) => {
    return Yup.object().shape({
        searchspringSiteId:
            Yup.string()
                .required(translations.application!.validations.required),
        athosSiteId:
            Yup.string()
                .required(translations.application!.validations.required)
    });
};
