import * as Yup from 'yup';
import { Translations } from '@/store/translations/translation-types';

export const validationSchema = (translations: Partial<Translations>) =>
    Yup.object().shape({
        hybridSearchTriggerKeywords: Yup.array()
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
            .test('max-15',
                translations.advancedSettings!.validationKeywordsErrorMaxArrayLength.replace('__length__', '15'),
                (value) => !value || value.length === 0 || value.length <= 15)
            .test(
                'keyword-length-range',
                translations.advancedSettings!.validationErrorEachKeywordLimit
                    .replace('__minLength__', '1')
                    .replace('__maxLength__', '20'),
                (value) =>
                    !value ||
                    value.every(item => {
                        const length = (item ?? '').length;
                        return length >= 1 && length <= 20;
                    })
            )
            .test(
                'no-duplicates',
                translations.advancedSettings!.validationErrorDuplicateValue,
                (value) => {
                    if (!Array.isArray(value) || value.length === 0) return true;

                    const normalized = value
                        .filter((v): v is string => typeof v === 'string' && v.trim() !== '')
                        .map(v => v.trim().toLowerCase());

                    return new Set(normalized).size === normalized.length;
                }
            ),
        hybridSearchSimilarityScoreThreshold: Yup.string()
            .trim()
            .required(translations.application!.validations.required)
            .test(
                'numeric-range',
                translations.advancedSettings!.validationErrorNumericRange
                    .replace('__min__', '1')
                    .replace('__max__', '99'),
                (value) => {
                    if (!value || value.trim() === '') return true;
                    const num = Number(value);
                    return !isNaN(num) && Number.isInteger(num) && num >= 1 && num <= 99;
                }
            ),

        hybridSearchTopResults: Yup.string()
            .trim()
            .required(translations.application!.validations.required)
            .test(
                'numeric-range',
                translations.advancedSettings!.validationErrorNumericRange
                    .replace('__min__', '1')
                    .replace('__max__', '99'),
                (value) => {
                    if (!value || value.trim() === '') return true;
                    const num = Number(value);
                    return !isNaN(num) && Number.isInteger(num) && num >= 1 && num <= 99;
                }
            ),
    });
