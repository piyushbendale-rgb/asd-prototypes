import * as Yup from 'yup';
import { validateURL } from '@/utils/url';
import { Translations } from '@/store/translations/translation-types';

export const validationSchema = (translations: Partial<Translations>) => Yup.object().shape({
    url: Yup.string()
        .required(translations.application!.validations.required)
        .test(
            'is-strict-url',
            translations.application!.validations.invalidURL,
            (value) => validateURL(value || '')
        ),
    updateIntervalMinutes: Yup.number().required(translations.csv!.scheduleIntervalValidationMessage),
    updateUrl: Yup.string().when('triggerFeedUpdate', {
        is: true,
        then: (schema) => schema
            .required(translations.application!.validations.required)
            .test(
                'is-strict-url',
                translations.application!.validations.invalidURL,
                (value) => validateURL(value || '')
            ),
        otherwise: (schema) => schema.notRequired(),
    }),
    triggerFeedUpdate: Yup.boolean().required(),
    allowedIndexRetryCount: Yup.string()
        .matches(/^[0-9]*$/, translations.csv!.onlyNumbersAllowed),
    formatConfig: Yup.object().shape({
        groupBySourceFieldName: Yup.string().nullable(),
        delimiter: Yup.string().required(translations.application!.validations.required),
        quoteCharacter: Yup.string().required(translations.application!.validations.required),
    })
});

export const minimumSyncPercentageValidationSchema = (translations: Partial<Translations>) => Yup.object().shape({
    minimumSyncPercentage: Yup.number()
        .required(translations.application!.validations.required)
        .moreThan(74, translations.csv!.minimumSyncPercentageValidationMessage)
        .lessThan(101, translations.csv!.minimumSyncPercentageValidationMessage),
});
