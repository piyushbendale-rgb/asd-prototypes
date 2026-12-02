import * as Yup from 'yup';
import { Translations } from '@/store/translations/translation-types';

//TODO: To confirm validations later with auth team & Story.
export const validationSchema = (translations: Partial<Translations>) =>
    Yup.object().shape({
        userEmail: Yup.string()
            .required(translations.application!.validations.required)
            .max(
                255,
                translations.application!.validations.maxLength.replace('__length__', '255')
            )
            .email(translations.application!.validations.invalidEmail)
            .matches(
                /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                translations.application!.validations.invalidEmail
            ),
        userPassword: Yup.string()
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
    });
