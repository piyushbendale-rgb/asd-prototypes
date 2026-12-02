import * as Yup from 'yup';
import { Translations } from '@/store/translations/translation-types';

export const validationSchema = (translations: Partial<Translations>) =>
    Yup.object({
        config: Yup.object({
            skuField: Yup.array()
                .of(Yup.string())
                .min(1, translations.application!.validations.required)
                .required(translations.application!.validations.required),
            days: Yup.number()
                .typeError(translations.application!.validations.numberOnly)
                .integer(translations.application!.validations.positiveNumberOnly)
                .positive(translations.application!.validations.positiveNumberOnly)
                .required(translations.application!.validations.required),
            ga4Enabled: Yup.boolean(),
        }),
    });
