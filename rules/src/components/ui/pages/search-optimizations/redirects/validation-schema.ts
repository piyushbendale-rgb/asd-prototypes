import * as Yup from 'yup';
import { Translations } from '@/store/translations/translation-types';

export const validationSchema = (translations: Partial<Translations>) => Yup.object().shape({
    terms: Yup.string()
        .required(translations.application!.validations.required)
        .matches(/^(?!\s*$).+/, translations.application!.validations.required)
        .matches(/^\s*[^,\s][^,]*?(?:\s*,\s*[^,\s][^,]*?)*\s*$/, translations.application!.validations.noTrailingCommas)
        .matches(/^([^\n,]{1,255})(,[^\n,]{1,255})*$/, translations.application!.validations.eachTermMaxLength.replace('__length__', '255'))
        .min(1, translations.application!.validations.minLength),
    url: Yup.string()
        .required(translations.application!.validations.required)
        .matches(/^(?!\s*$).+/, translations.application!.validations.required)
        .matches(/^[^'"]*$/, translations.application!.validations.noQuotationMarks)
        .min(1, translations.application!.validations.minLength)
        .max(255, translations.application!.validations.maxLength.replace('__length__', '255')),
});
