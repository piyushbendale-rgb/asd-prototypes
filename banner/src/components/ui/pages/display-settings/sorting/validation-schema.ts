import * as Yup from 'yup';
import { Translations } from '@/store/translations/translation-types';

export const validationSchema = (translations: Partial<Translations>, isEditRelevancy: boolean) => Yup.object().shape({
    label: Yup.string()
        .required(translations.application!.validations.required)
        .matches(/^(?!\s*$).+/, translations.application!.validations.required)
        .min(1, translations.application!.validations.minLength)
        .max(isEditRelevancy ? 100 : 255, translations.application!.validations.maxLength.replace('__length__', isEditRelevancy ? '100' : '255')),
    direction: Yup.string()
        .required(translations.application!.validations.required),
    fieldIndex: Yup.number()
        .nullable()
        .required(translations.application!.validations.required),
});
