import * as Yup from 'yup';
import { Translations } from '@/store/translations/translation-types';

export const validationSchema = (translations: Partial<Translations>) => Yup.object().shape({
    term: Yup.string()
        .required(translations.application!.validations.required)
        .matches(/^(?!\s*$).+/, translations.application!.validations.required)
        .matches(/^[^\s]+$/, translations.application!.validations.noSpace)
        .max(255, translations.application!.validations.maxLength.replace('__length__', '255')),
});
