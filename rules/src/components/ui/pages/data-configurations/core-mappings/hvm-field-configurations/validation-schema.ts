import * as Yup from 'yup';
import { Translations } from '@/store/translations/translation-types';

export const validationSchema = (translations: Partial<Translations>) => Yup.object().shape({
    fieldId: Yup.number()
        .nullable()
        .required(translations.application!.validations.required)
});
