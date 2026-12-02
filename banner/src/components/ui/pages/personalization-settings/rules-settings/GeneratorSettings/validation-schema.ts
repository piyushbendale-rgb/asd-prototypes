import * as Yup from 'yup';
import { Translations } from '@/store/translations/translation-types';

export const validationSchema = (
    translations: Partial<Translations>,
) => {
    return Yup.object().shape({
        settings: Yup.object().shape({
            minMax: Yup.object().shape({
                minLikelihood: Yup
                    .number()
                    .test(
                        'is-within-range',
                        translations.personalizationSettings!.numberFieldValidationMessageForBetween
                            .replace('__field_name__', 'Min Likelihood')
                            .replace('__start__', '1')
                            .replace('__end__', '5'),
                        (value) => value !== undefined && value >= 1 && value <= 5
                    )
                    .typeError(translations.application!.validations.invalidValue).required(translations.application!.validations.required),
                minCommon: Yup
                    .number()
                    .test(
                        'is-within-range',
                        translations.personalizationSettings!.numberFieldValidationMessageForBetween
                            .replace('__field_name__', 'Min Common')
                            .replace('__start__', '1')
                            .replace('__end__', '5'),
                        (value) => value !== undefined && value >= 1 && value <= 5
                    )
                    .typeError(translations.application!.validations.invalidValue).required(translations.application!.validations.required),
            }),
            recs: Yup.object().shape({
                salesMonths: Yup
                    .number()
                    .test(
                        'is-within-range',
                        translations.personalizationSettings!.numberFieldValidationMessageForBetween
                            .replace('__field_name__', 'Sales Months')
                            .replace('__start__', '1')
                            .replace('__end__', '60'),
                        (value) => value !== undefined && value >= 1 && value <= 60
                    )
                    .typeError(translations.application!.validations.invalidValue).required(translations.application!.validations.required),
                clickStreamWeeks: Yup
                    .number()
                    .test(
                        'is-within-range',
                        translations.personalizationSettings!.numberFieldValidationMessageForBetween
                            .replace('__field_name__', 'Click Stream Weeks')
                            .replace('__start__', '1')
                            .replace('__end__', '78'),
                        (value) => value !== undefined && value >= 1 && value <= 78
                    )
                    .typeError(translations.application!.validations.invalidValue).required(translations.application!.validations.required),
                searchWeeks: Yup
                    .number()
                    .test(
                        'is-within-range',
                        translations.personalizationSettings!.numberFieldValidationMessageForBetween
                            .replace('__field_name__', 'Search Weeks')
                            .replace('__start__', '0')
                            .replace('__end__', '52'),
                        (value) => value === undefined || (value >= 0 && value <= 52)
                    )
                    .typeError(translations.application!.validations.invalidValue),
                numTopSearches: Yup
                    .number()
                    .test(
                        'is-within-range',
                        translations.personalizationSettings!.numberFieldValidationMessageForBetween
                            .replace('__field_name__', 'Num Top Searches')
                            .replace('__start__', '0')
                            .replace('__end__', '50000'),
                        (value) => value === undefined || (value >= 0 && value <= 50000)
                    )
                    .typeError(translations.application!.validations.invalidValue),
            }),
            topSell: Yup.object().shape({
                rangeInDays: Yup
                    .number()
                    .test(
                        'is-within-range',
                        translations.personalizationSettings!.numberFieldValidationMessageForBetween
                            .replace('__field_name__', 'Click Stream Weeks')
                            .replace('__start__', '7')
                            .replace('__end__', '150'),
                        (value) => value !== undefined && value >= 7 && value <= 150
                    )
                    .typeError(translations.application!.validations.invalidValue).required(translations.application!.validations.required),
                filterTopSellers: Yup.string().required(translations.application!.validations.required),
            }),
            similar: Yup.object().shape({
                clickStreamRule: Yup.string().required(translations.application!.validations.required),
                topSellerRule: Yup.string().required(translations.application!.validations.required),
            })
        })
    });
};
