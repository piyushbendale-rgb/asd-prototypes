import * as Yup from 'yup';
import { FilterRule } from '@/models/SiteRecommendationProfiles';
import { Translations } from '@/store/translations/translation-types';

export const FilterSchema = (translations: Partial<Translations>) =>
    Yup.object({
        field: Yup.string().required(translations.recommendationProfiles!.formFiltersTabFieldRequired).min(1, translations.recommendationProfiles!.formFiltersTabFieldRequired),
        operator: Yup.string().when('field', {
            is: (field: string) => field && field.length > 0,
            then: (schema) => schema.required(translations.recommendationProfiles!.formFiltersTabOperatorRequired),
            otherwise: (schema) => schema.notRequired()
        }).min(1, translations.recommendationProfiles!.formFiltersTabOperatorRequired),
        operand: Yup.array().when('operator', {
            is: (operator: string) => operator && operator.length > 0,
            then: (schema) => schema.required(translations.recommendationProfiles!.formFiltersTabValueRequired).min(1, translations.recommendationProfiles!.formFiltersTabValueRequired),
            otherwise: (schema) => schema.notRequired()
        }).of(Yup.mixed()),
        betweenValue: Yup.string().nullable()
    }).test(
        'between-validation',
        translations.recommendationProfiles!.invalidRangeInBetweenValue,
        function (value) {
            if (!value || value.operator !== 'between') return true;

            const operandValue = Number(value.operand?.[0]);
            const betweenValue = Number(value.betweenValue);

            if (isNaN(operandValue) || isNaN(betweenValue)) return true;

            if (operandValue > betweenValue) {
                return this.createError({
                    path: 'betweenValue',
                    message: translations.recommendationProfiles!.invalidRangeInBetweenValue,
                });
            }

            return true;
        }
    );

export const validationSchema = (translations: Partial<Translations>, recTypes: Record<string, string>, implementationTypeValues: Array<string>) => {
    return Yup.object().shape({
        label: Yup
            .string()
            .required(translations.application!.validations.required)
            .min(1, translations.application!.validations.minLength)
            .max(255, translations.application!.validations.maxLength.replace('__length__', '255')),
        threshold: Yup.number()
            .required(translations.application!.validations.required)
            .test(
                'is-within-range',
                translations.recommendationProfiles!.numberFieldValidationMessageForBetween
                    .replace('__field_name__', 'Threshold')
                    .replace('__start__', '1')
                    .replace('__end__', '10'),
                (value) => value !== undefined && value > 0 && value <= 10
            ),
        boost: Yup.object().shape({
            rules: Yup.array().of(
                Yup.object({
                    field: Yup.string().required(translations.application!.validations.required).min(1, translations.application!.validations.required),
                    operator: Yup.string().when(['field', 'direction'], {
                        is: (field?: string, direction?: string) =>
                            !!field && !direction,
                        then: (schema) =>
                            schema
                                .required(translations.application!.validations.required)
                                .min(1, translations.application!.validations.required),
                        otherwise: (schema) => schema.notRequired(),
                    }),
                    operand: Yup.array().when('operator', {
                        is: (operator: string) => operator && operator.length > 0,
                        then: (schema) => schema.required(translations.application!.validations.required).min(1, translations.application!.validations.required),
                        otherwise: (schema) => schema.notRequired()
                    }),
                    beaconBoost: Yup.boolean().nullable()
                }))
        }),
        filter: Yup.object().shape({
            multi: Yup.string(),
            rules: Yup.array().of(FilterSchema(translations))
                .test('no-duplicate-fields', translations.recommendationProfiles!.formFiltersTabDuplicateField, function (rules) {
                    if (!rules || rules.length < 2) return true;

                    const fieldRuleMap = rules.reduce((acc, rule, index) => {
                        if (!rule.field) {
                            return acc;
                        }

                        if (!acc[rule.field]) {
                            acc[rule.field] = [];
                        }

                        acc[rule.field].push({ index, operator: rule.operator });
                        return acc;
                    }, {} as Record<string, Array<{ index: number; operator?: string }>>);

                    const duplicateErrors: Yup.ValidationError[] = [];

                    Object.values(fieldRuleMap).forEach((entries) => {
                        if (entries.length < 2) {
                            return;
                        }

                        const operators = new Set(entries.map((entry) => entry.operator));
                        const isAllowedRangePair = entries.length === 2 && operators.has('>') && operators.has('<');

                        if (isAllowedRangePair) {
                            const greaterRule = entries.find((entry) => entry.operator === '>');
                            const lessRule = entries.find((entry) => entry.operator === '<');

                            const rulesArray = this.originalValue as FilterRule[];

                            const minValue = rulesArray[greaterRule!.index]?.operand?.[0];
                            const maxValue = rulesArray[lessRule!.index]?.operand?.[0];

                            if (
                                typeof minValue === 'number' &&
                                typeof maxValue === 'number' &&
                                minValue >= maxValue
                            ) {
                                duplicateErrors.push(
                                    this.createError({
                                        path: `${this.path}[${greaterRule!.index}].operand`,
                                        message: translations.recommendationProfiles!.formFiltersTabInvalidRange,
                                    }),
                                    this.createError({
                                        path: `${this.path}[${lessRule!.index}].operand`,
                                        message: translations.recommendationProfiles!.formFiltersTabInvalidRange,
                                    })
                                );
                            }

                            return;
                        }
                        entries.forEach((entry) => {
                            duplicateErrors.push(this.createError({
                                path: `${this.path}[${entry.index}].field`,
                                message: translations.recommendationProfiles!.formFiltersTabDuplicateField,
                            }));
                        });
                    });

                    if (duplicateErrors.length === 0) return true;

                    return new Yup.ValidationError(duplicateErrors);
                }),
        }),
        bundleVersionId: Yup.mixed()
            .test(
                'required-for-snap',
                translations.application!.validations.required,
                function (value) {
                    const isSnapBased = implementationTypeValues
                        .map((type: string) => type.toLowerCase())
                        .some(type => type === 'snap' || type === 'snap templates');
                    // If Snap / Snap Templates → value is required
                    if (isSnapBased && (value === 0 || value === undefined)) {
                        return this.createError({
                            message: translations.recommendationProfiles!.formTemplateRequiredError,
                        });
                    }

                    return true;
                }
            ),
        presets: Yup.object().shape({
            dedupe: Yup.boolean().nullable(),
            limit: Yup.number().integer().nullable()
                .min(1, translations.recommendationProfiles!.numberFieldValidationMessageForBetween
                    .replace('__field_name__', 'Limit')
                    .replace('__start__', '1')
                    .replace('__end__', '20'))
                .max(20, translations.recommendationProfiles!.numberFieldValidationMessageForBetween
                    .replace('__field_name__', 'Limit')
                    .replace('__start__', '1')
                    .replace('__end__', '20')),
            categories: Yup.array().of(Yup.string()).nullable(),
            brands: Yup.array().of(Yup.string()).nullable(),
            blockedItems: Yup.array().of(Yup.string()).nullable(),
            searchTerm: Yup.string().nullable(),
        }),
        pinningRules: Yup.array().when('recType', {
            is: (recType: string) => recType === recTypes.HAND_PICKED,
            then: (schema) =>
                schema.test(
                    'has-rule',
                    translations.application!.validations.required,
                    (value) => Array.isArray(value) && value.length > 0
                ),
            otherwise: (schema) => schema.notRequired(),
        }),
    });
};
