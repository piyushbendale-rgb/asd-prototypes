import * as Yup from 'yup';
import { Translations } from '@/store/translations/translation-types';

export const validationSchema = (translations: Partial<Translations>) => Yup.object().shape({
    terms: Yup.string()
        .required(translations.application!.validations.required)
        .matches(/^(?!\s*$).+/, translations.application!.validations.required)
        .matches(/^\s*[^,\s][^,]*?(?:\s*,\s*[^,\s][^,]*?)*\s*$/, translations.application!.validations.noTrailingCommas)
        .max(255, translations.application!.validations.maxLength.replace('__length__', '255')),
    replacement: Yup.string()
        .required(translations.application!.validations.required)
        .matches(/^(?!\s*$).+/, translations.application!.validations.required)
        .matches(/^[^,]+$/, translations.application!.validations.noCommas)
        .max(255, translations.application!.validations.maxLength.replace('__length__', '255')),
});
