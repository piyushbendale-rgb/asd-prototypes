import * as Yup from 'yup';
import { Translations } from '@/store/translations/translation-types';

export const validationSchema = (translations: Partial<Translations>) =>
    Yup.object().shape({
        email: Yup.string()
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
    });
