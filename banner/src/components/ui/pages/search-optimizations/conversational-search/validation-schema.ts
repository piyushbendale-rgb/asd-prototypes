import * as Yup from 'yup';
import { Translations } from '@/store/translations/translation-types';

export const validationSchema = (translations: Partial<Translations>) =>
    Yup.object().shape({
        greetingMessage: Yup.string()
            .trim()
            .required(translations.application!.validations.required)
            .min(5, translations.conversationalSearch!.validationErrorMinCharLength.replace('__length__', '5'))
            .max(200, translations.conversationalSearch!.validationErrorMaxCharLength.replace('__length__', '200')),
        aboutStore: Yup.string()
            .trim()
            .required(translations.application!.validations.required)
            .min(30, translations.conversationalSearch!.validationErrorMinCharLength.replace('__length__', '30'))
            .max(500, translations.conversationalSearch!.validationErrorMaxCharLength.replace('__length__', '500')),
        frequentQuestions: Yup.array()
            .of(Yup
                .string()
                .transform(v => (typeof v === 'string' ? v.trim() : v))
                .test(
                    'non-empty',
                    translations.application!.validations.required,
                    (value) => typeof value === 'string' && value.length > 0
                )
                .required(translations.application!.validations.required))
            .optional()
            .test('max-5',
                translations.conversationalSearch!.validationQuestionsErrorMaxArrayLength.replace('__length__', '5'),
                (value) => !value || value.length <= 5)
            .test(
                'question-length-range',
                translations.conversationalSearch!.validationErrorEachQuestionLimit
                    .replace('__minLength__', '10')
                    .replace('__maxLength__', '50'),
                (value) =>
                    !value ||
                    value.every(item => {
                        const length = (item ?? '').length;
                        return length >= 10 && length <= 50;
                    })
            )
            .test(
                'no-duplicates',
                translations.conversationalSearch!.validationErrorDuplicateValue,
                (value) => {
                    if (!Array.isArray(value)) return true;

                    const normalized = value
                        .filter((v): v is string => typeof v === 'string' && v.trim() !== '')
                        .map(v => v.trim().toLowerCase());

                    return new Set(normalized).size === normalized.length;
                }
            ),
        communicationTone: Yup.string().optional(),
        topCategories: Yup.array()
            .of(Yup.string()
                .transform(v => (typeof v === 'string' ? v.trim() : v))
                .test(
                    'non-empty',
                    translations.application!.validations.required,
                    (value) => typeof value === 'string' && value.length > 0
                ))
            .required(translations.application!.validations.required)
            .min(1, translations.application!.validations.required)
            .test(
                'category-length-range',
                translations.conversationalSearch!.validationErrorEachCategoriesLimit
                    .replace('__minLength__', '1')
                    .replace('__maxLength__', '51'),
                (value) =>
                    !value ||
                    value.every(item => {
                        const length = (item ?? '').length;
                        return length >= 1 && length <= 51;
                    })
            )
            .test('max-10',
                translations.conversationalSearch!.validationErrorMaxArrayLength.replace('__length__', '10'),
                (value) => !value || value.length <= 10)
            .test(
                'no-duplicates',
                translations.conversationalSearch!.validationErrorDuplicateValue,
                (value) => {
                    if (!Array.isArray(value)) return true;
                    const normalized = value
                        .filter((v): v is string => typeof v === 'string' && v.trim() !== '')
                        .map(v => v.trim().toLowerCase());
                    return new Set(normalized).size === normalized.length;
                }
            ),
        recommendationProfileId: Yup.number()
            .when('similarProductRecommendationsEnabled', {
                is: true,
                then: (schema) => schema.min(1, translations.application!.validations.required),
                otherwise: (schema) => schema.optional(),
            }),
    });

export const sessionLimitValidationSchema = (translations: Partial<Translations>) =>
    Yup.object().shape({
        monthlySessionLimit: Yup.number()
            .transform((value, originalValue) =>
                typeof originalValue === 'string' && originalValue.trim() === '' ? undefined : value
            )
            .typeError(translations.conversationalSearch!.sessionLimitMustBeNumberError)
            .required(translations.application!.validations.required)
            .integer(translations.conversationalSearch!.sessionLimitMustBeNumberError)
            .positive(translations.conversationalSearch!.sessionLimitMustBeNumberError)
            .test(
                'no-decimal',
                translations.conversationalSearch!.sessionLimitMustBeNumberError,
                function (_value) {
                    const original = this.originalValue;
                    if (typeof original === 'string' && original.includes('.')) {
                        return false;
                    }
                    return true;
                }
            ),
    });

export const customInstructionsValidationSchema = (translations: Partial<Translations>) =>
    Yup.object().shape({
        globalInstructions: Yup.string()
            .trim()
            .max(256, translations.conversationalSearch!.validationErrorMaxCharacterLength.replace('__length__', '256')),
        productQA: Yup.string()
            .trim()
            .max(256, translations.conversationalSearch!.validationErrorMaxCharacterLength.replace('__length__', '256')),
        comparison: Yup.string()
            .trim()
            .max(256, translations.conversationalSearch!.validationErrorMaxCharacterLength.replace('__length__', '256')),
        search: Yup.string()
            .trim()
            .max(256, translations.conversationalSearch!.validationErrorMaxCharacterLength.replace('__length__', '256')),
        inspiration: Yup.string()
            .trim()
            .max(256, translations.conversationalSearch!.validationErrorMaxCharacterLength.replace('__length__', '256')),
        imageSearch: Yup.string()
            .trim()
            .max(256, translations.conversationalSearch!.validationErrorMaxCharacterLength.replace('__length__', '256')),
    });
