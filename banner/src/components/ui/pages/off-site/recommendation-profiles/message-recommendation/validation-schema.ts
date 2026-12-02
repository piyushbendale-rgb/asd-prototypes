import * as Yup from 'yup';
import { Translations } from '@/store/translations/translation-types';

export const FilterSchema = (translations: Partial<Translations>) =>
    Yup.object({
        field: Yup.string().required(translations.application!.validations.required).min(1, translations.application!.validations.required),
        operator: Yup.string().when('field', {
            is: (field: string) => field && field.length > 0,
            then: (schema) => schema.required(translations.application!.validations.required),
            otherwise: (schema) => schema.notRequired()
        }).min(1, translations.application!.validations.required),
        operand: Yup.array().when('operator', {
            is: (operator: string) => operator && operator.length > 0,
            then: (schema) => schema.required(translations.application!.validations.required).min(1, translations.application!.validations.required),
            otherwise: (schema) => schema.notRequired()
        }).of(Yup.mixed()),
        betweenValue: Yup.string().nullable()
    }).test(
        'between-validation',
        translations.marketingAutomation!.invalidRangeInBetweenValue,
        function (value) {
            if (!value || value.operator !== 'between') return true;

            const operandValue = Number(value.operand?.[0]);
            const betweenValue = Number(value.betweenValue);

            if (isNaN(operandValue) || isNaN(betweenValue)) return true;

            if (operandValue > betweenValue) {
                return this.createError({
                    path: 'betweenValue',
                    message: translations.marketingAutomation!.invalidRangeInBetweenValue,
                });
            }

            return true;
        }
    );

export const validationSchema = (translations: Partial<Translations>) => {
    return Yup.object().shape({
        label: Yup
            .string()
            .required(translations.application!.validations.required)
            .matches(/[a-zA-Z]/, translations.application!.validations.invalidValue)
            .min(1, translations.application!.validations.minLength),
        layoutSettings: Yup.object().shape({
            mobileBreakPoint: Yup
                .string()
                .test(
                    'is-px-only',
                    translations.application!.validations.required,
                    (value) => value !== 'px'
                )
                .test(
                    'is-within-range',
                    translations.marketingAutomation!.numberFieldValidationMessageForBetween
                        .replace('__field_name__', 'Breakpoint')
                        .replace('__start__', '1')
                        .replace('__end__', '99999999'),
                    (value) =>
                    (value !== undefined &&
                        value !== 'px'
                        && (Number(value.replace('px', '')) > 0 && Number(value.replace('px', '')) < 99999999)
                    )
                )
                .notRequired(),
            desktop: Yup.object().shape({
                recsPerRow: Yup
                    .number()
                    .required(translations.application!.validations.required)
                    .test(
                        'is-within-range',
                        translations.marketingAutomation!.numberFieldValidationMessageForBetween
                            .replace('__field_name__', 'Recs per row')
                            .replace('__start__', '1')
                            .replace('__end__', '10'),
                        (value) => value !== undefined && value > 0 && value <= 10
                    ),
                numRows: Yup
                    .number()
                    .required(translations.application!.validations.required)
                    .test(
                        'max-rows-validation',
                        function (value) {
                            const { recsPerRow } = this.parent;
                            const maxNumRows = Math.floor(20 / recsPerRow);

                            if (value > maxNumRows || value < 1) {
                                return this.createError({
                                    message: translations.marketingAutomation!.numberFieldValidationMessageForBetween
                                        .replace('__field_name__', 'Recs per row')
                                        .replace('__start__', '1')
                                        .replace('__end__', `${maxNumRows}`)
                                });
                            }

                            return true;
                        }
                    ),
                cellPadding: Yup
                    .string()
                    .test(
                        'is-px-only',
                        translations.application!.validations.required,
                        (value) => value !== 'px'
                    ).test(
                        'is-within-range',
                        translations.marketingAutomation!.numberFieldValidationMessageForBetween
                            .replace('__field_name__', 'Cell Padding')
                            .replace('__start__', '0')
                            .replace('__end__', '99999999'),
                        (value) =>
                        (value !== undefined &&
                            value !== 'px'
                            && (Number(value.replace('px', '')) >= 0 && Number(value.replace('px', '')) <= 99999999)
                        )
                    )
            }),
            mobile: Yup.object().shape({
                recsPerRow: Yup
                    .number()
                    .required(translations.application!.validations.required)
                    .test(
                        'is-within-range',
                        translations.marketingAutomation!.numberFieldValidationMessageForBetween
                            .replace('__field_name__', 'Recs per row')
                            .replace('__start__', '1')
                            .replace('__end__', '10'),
                        (value) => value !== undefined && value > 0 && value <= 10
                    ),
                numRows: Yup
                    .number()
                    .required(translations.application!.validations.required)
                    .test(
                        'max-rows-validation',
                        function (value) {
                            const { recsPerRow } = this.parent;
                            const maxNumRows = Math.floor(20 / recsPerRow);

                            if (value > maxNumRows || value < 1) {
                                return this.createError({
                                    message: translations.marketingAutomation!.numberFieldValidationMessageForBetween
                                        .replace('__field_name__', 'Recs per row')
                                        .replace('__start__', '1')
                                        .replace('__end__', `${maxNumRows}`)
                                });
                            }

                            return true;
                        }
                    ),
                cellPadding: Yup
                    .string()
                    .test(
                        'is-px-only',
                        translations.application!.validations.required,
                        (value) => value !== 'px'
                    ).test(
                        'is-within-range',
                        translations.marketingAutomation!.numberFieldValidationMessageForBetween
                            .replace('__field_name__', 'Cell Padding')
                            .replace('__start__', '0')
                            .replace('__end__', '99999999'),
                        (value) =>
                        (value !== undefined &&
                            value !== 'px'
                            && (Number(value.replace('px', '')) >= 0 && Number(value.replace('px', '')) <= 99999999)
                        )
                    ),
            })
        }),
        boost: Yup.object().shape({
            rules: Yup.array().of(
                Yup.object({
                    field: Yup.string().required(translations.application!.validations.required).min(1, translations.application!.validations.required),
                    operator: Yup.string().when(['field', 'direction'], {
                        is: (field?: string, direction?: string) => !!field && !direction,
                        then: (schema) => schema.required(translations.application!.validations.required),
                        otherwise: (schema) => schema.notRequired()
                    }).min(1, translations.application!.validations.required),
                    operand: Yup.array().when('operator', {
                        is: (operator: string) => operator && operator.length > 0,
                        then: (schema) => schema.required(translations.application!.validations.required).min(1, translations.application!.validations.required),
                        otherwise: (schema) => schema.notRequired()
                    })
                }))
        }),
        presets: Yup.object().shape({
            brands: Yup.array().of(Yup.string()),
            categories: Yup.array().of(Yup.string()),
        })
    }).test(
        'trending-type-presets-validation',
        translations.application!.validations.required,
        function (value: { trendingType?: string | null; presets?: { brands?: (string | undefined)[] | null; categories?: (string | undefined)[] | null } }) {
            if (!value) return true;

            if (value.trendingType === 'brand' && (!value.presets?.brands || value.presets.brands.length === 0)) {
                return this.createError({
                    path: 'presets.brands',
                    message: translations.application!.validations.required,
                });
            }

            if (value.trendingType === 'category' && (!value.presets?.categories || value.presets.categories.length === 0)) {
                return this.createError({
                    path: 'presets.categories',
                    message: translations.application!.validations.required,
                });
            }

            return true;
        }
    );
};
