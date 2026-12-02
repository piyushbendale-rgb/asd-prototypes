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
    updateIntervalMinutes: Yup.number().required(translations.json!.scheduleIntervalValidationMessage),
    allowedIndexRetryCount: Yup.string()
        .matches(/^[0-9]*$/, translations.json!.onlyNumbersAllowed),
    formatConfig: Yup.object().shape({
        groupBySourceFieldName: Yup.string().nullable()
    })
});

export const minimumSyncPercentageValidationSchema = (translations: Partial<Translations>) => Yup.object().shape({
    minimumSyncPercentage: Yup.number()
        .required(translations.application!.validations.required)
        .moreThan(74, translations.json!.minimumSyncPercentageValidationMessage)
        .lessThan(101, translations.json!.minimumSyncPercentageValidationMessage),
});
