import * as Yup from 'yup';
import { Translations } from '@/store/translations/translation-types';

export const validationSchema = (translations: Partial<Translations>, isGroupedSynonymForm: boolean) => Yup.object().shape({
    terms: Yup.string()
        .required(translations.application!.validations.required)
        .max(255, translations.application!.validations.maxLength.replace('__length__', '255'))
        .matches(/(.|\s)*\S(.|\s)*/, translations.application!.validations.required)
        .when([], {
            is: () => isGroupedSynonymForm,
            then: (s) => s
                .matches(/^(?:[^,]+,[^,]+).*$/, translations.application!.validations.minTwoPair)
                .matches(/^\s*[^,\s][^,]*?(?:\s*,\s*[^,\s][^,]*?)*\s*$/, translations.application!.validations.noTrailingCommas),
            otherwise: (s) => s.matches(/^[^,]+$/, translations.application!.validations.noCommas)
        }),

    alternateTerms: Yup.string()
        .when([], {
            is: () => isGroupedSynonymForm,
            then: (s) => s.notRequired(),
            otherwise: (s) => s.required(translations.application!.validations.required)
        })
        .matches(/(.|\s)*\S(.|\s)*/, translations.application!.validations.required)
        .matches(/^\s*[^,\s][^,]*?(?:\s*,\s*[^,\s][^,]*?)*\s*$/, translations.application!.validations.noTrailingCommas)
        .max(255, translations.application!.validations.maxLength.replace('__length__', '255'))
});
