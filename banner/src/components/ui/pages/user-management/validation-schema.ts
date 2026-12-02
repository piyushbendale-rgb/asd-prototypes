import * as Yup from 'yup';
import { Translations } from '@/store/translations/translation-types';

export const validationSchema = (translations: Partial<Translations>, formType: 'create' | 'edit' = 'create') => {
    if (formType === 'create') {
        return Yup.object().shape({
            email: Yup.string()
                .required(translations.application!.validations.required)
                .max(64, translations.application!.validations.maxLength.replace('__length__', '64'))
                .email(translations.application!.validations.invalidEmail)
                .matches(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, translations.application!.validations.invalidEmail),
            firstName: Yup.string()
                .required(translations.application!.validations.required)
                .max(32, translations.application!.validations.maxLength?.replace('__length__', '32'))
                .test('no-trailing-space', translations.application!.validations.noLeadingTrailingSpace, value => {
                    return value === value?.trim();
                }),
            lastName: Yup.string()
                .required(translations.application!.validations.required)
                .max(32, translations.application!.validations.maxLength?.replace('__length__', '32'))
                .test('no-trailing-space', translations.application!.validations.noLeadingTrailingSpace, value => {
                    return value === value?.trim();
                }),
            timezoneIdentifier: Yup.string()
                .required(translations.application!.validations.required),
        });
    }

    return Yup.object().shape({
        email: Yup.string()
            .required(translations.application!.validations.required)
            .email(translations.application!.validations.invalidEmail)
            .max(64, translations.application!.validations.maxLength.replace('__length__', '64'))
            .matches(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, translations.application!.validations.invalidEmail),
        firstName: Yup.string()
            .max(32, translations.application!.validations.maxLength?.replace('__length__', '32'))
            .test('no-trailing-space', translations.application!.validations.noLeadingTrailingSpace, value => {
                return value === value?.trim();
            }),
        lastName: Yup.string().optional(),
        timezoneIdentifier: Yup.string().nullable().optional(),
    });
};
