import * as Yup from 'yup';
import { Translations } from '@/store/translations/translation-types';

export const validationSchema = (translations: Partial<Translations>) =>
    Yup.object().shape({
        password: Yup.string()
            .required(translations.application!.validations.required)
            .min(
                8,
                translations.application!.validations.minPasswordLength.replace('__length__', '8')
            )
            .max(
                255,
                translations.application!.validations.maxLength.replace('__length__', '255')
            )
            .matches(/^[^\s]+$/, translations.application!.validations.noSpace),
        repeatPassword: Yup.string()
            .required(translations.application!.validations.required)
            .oneOf(
                [Yup.ref('password')],
                translations.application!.validations.passwordsDoNotMatch
            )
    });
