import * as Yup from 'yup';
import { Translations } from '@/store/translations/translation-types';

export const validationSchema = (translations: Partial<Translations>) =>
    Yup.object().shape({
        firstName: Yup.string()
            .required(translations.application!.validations.required)
            .max(32, translations.application!.validations.maxLength.replace('__length__', '32')),
        lastName: Yup.string()
            .required(translations.application!.validations.required)
            .max(32, translations.application!.validations.maxLength.replace('__length__', '32')),
        email: Yup.string()
            .required(translations.application!.validations.required)
            .email(translations.application!.validations.invalidEmail)
            .max(64, translations.application!.validations.maxLength.replace('__length__', '64')),
        phoneNumber: Yup.string()
            .matches(/^\+?[0-9]+$/, translations.application!.validations.invalidNumber)
            .required(translations.application!.validations.required)
            .max(20, translations.application!.validations.maxLength.replace('__length__', '20')),
        timezoneIdentifier: Yup.string()
            .required(translations.application!.validations.required),
    });
