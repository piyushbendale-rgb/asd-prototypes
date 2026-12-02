import * as Yup from 'yup';
import { Translations } from '@/store/translations/translation-types';

export const getFieldSchema = (key: string, translations: Partial<Translations>, requiredFields: string[]) =>
    Yup.object({
        value: Yup.string()
            .when([], {
                is: () => requiredFields.includes(key),
                then: (schema) =>
                    schema
                        .required(translations.application!.validations.required)
                        .min(1, translations.application!.validations.required),
                otherwise: (schema) => schema,
            }),
        custom: Yup.string().when('value', {
            is: (val: string) => val === 'custom' && requiredFields.includes(key),
            then: (schema) =>
                schema
                    .required(translations.application!.validations.required)
                    .min(1, translations.application!.validations.required)
                    .matches(
                        /^$|^.*%.+%.*$/,
                        translations.application!.validations.invalidPlaceholderFormat
                    ),
            otherwise: (schema) => schema,
        }),
    });

export const validationSchema = (translations: Partial<Translations>, requiredFields: string[], keyMappings: string[]) => {
    const shape = Object.fromEntries(
        keyMappings.map((key) => [
            key,
            getFieldSchema(key, translations, requiredFields),
        ])
    );

    return Yup.object().shape(shape);
};
