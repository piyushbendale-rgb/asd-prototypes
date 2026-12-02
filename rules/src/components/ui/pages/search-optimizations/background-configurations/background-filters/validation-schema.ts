import * as Yup from 'yup';
import { Translations } from '@/store/translations/translation-types';

export const validationSchema = (translations: Partial<Translations>) => Yup.object().shape({
    term: Yup.string()
        .required(translations.application!.validations.required)
        .matches(/^(?!\s*$).+/, translations.application!.validations.required)
        .min(1, translations.application!.validations.minLength)
        .max(255, translations.application!.validations.maxLength.replace('__length__', '255')),
    value: Yup.array()
        .of(
            Yup.object().shape({
                field: Yup.string().required(translations.application!.validations.required),
                value: Yup.string()
                    .required(translations.application!.validations.required)
                    .matches(/^(?!\s*$).+/, translations.application!.validations.required)
                    .matches(/^\s*[^,\s][^,]*?(?:\s*,\s*[^,\s][^,]*?)*\s*$/, translations.application!.validations.noTrailingCommas)
                    .max(255, translations.application!.validations.maxLength.replace('__length__', '255')),
            }),
        )
        .min(1, translations.application!.validations.minLength)
        .max(255, translations.application!.validations.maxLength.replace('__length__', '255')),
});
