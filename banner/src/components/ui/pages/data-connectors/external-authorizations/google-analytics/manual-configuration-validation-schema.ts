import * as Yup from 'yup';
import { Translations } from '@/store/translations/translation-types';

export const validationSchema = (translations: Partial<Translations>) => Yup.object().shape({
    accountId: Yup.string()
        .required(translations.application!.validations.required),

    propertyId: Yup.string()
        .required(translations.application!.validations.required),
});
