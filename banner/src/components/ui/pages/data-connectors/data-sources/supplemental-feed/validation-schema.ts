import * as Yup from 'yup';
import { Translations } from '@/store/translations/translation-types';

export const validationSchema = (translations: Partial<Translations>) => Yup.object().shape({
    class: Yup.string()
        .required(translations.application!.validations.required),
    order: Yup.number()
        .required(translations.application!.validations.required)
        .min(0, translations.application!.validations.minLength)
        .max(255, translations.application!.validations.maxLength.replace('__length__', '255')),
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
