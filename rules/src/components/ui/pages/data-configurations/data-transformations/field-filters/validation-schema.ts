import * as Yup from 'yup';
import { Translations } from '@/store/translations/translation-types';

export const validationSchema = (translations: Partial<Translations>) => Yup.object().shape({
    fieldId: Yup.number()
        .required(translations.application!.validations.required)
        .moreThan(0, translations.application!.validations.required),
    class: Yup.string()
        .required(translations.application!.validations.required),
    order: Yup.number()
        .required(translations.application!.validations.required)
        .positive(translations.application!.validations.zeroOrHigher)
        .max(255, translations.fieldFilters!.orderFieldValidation)
        .moreThan(-1, translations.application!.validations.zeroOrHigher),
    config: Yup.string()
        .required(translations.application!.validations.required)
        .transform(value => value.trim())
        .test(
            'is-valid-json',
            translations.application!.validations.invalidJsonFormat,
            value => {
                if (!value) return false;
                try {
                    JSON.parse(value);
                    return true;
                } catch (e) {
                    return false;
                }
            }
        )
});
