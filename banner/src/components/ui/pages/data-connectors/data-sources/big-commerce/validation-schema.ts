import * as Yup from 'yup';
import { validateURL } from '@/utils/url';
import { Translations } from '@/store/translations/translation-types';

export const validationSchema = (translations: Partial<Translations>, isDeltaIndexingEnabled: boolean) => Yup.object().shape({
    url: Yup.string()
        .required(translations.application!.validations.required)
        .test('is-strict-url', translations.application!.validations.invalidURL, (value) => validateURL(value || '')),
    newUsername: Yup.string().required(translations.application!.validations.required),
    newPassword: Yup.string().required(translations.application!.validations.required),
    updateIntervalMinutes: Yup.number().required(translations.bigCommerce!.scheduleIntervalValidationMessage),
    allowedIndexRetryCount: Yup.string()
        .matches(/^[0-9]*$/, translations.bigCommerce!.onlyNumbersAllowed),
    formatConfig: Yup.object().shape({
        storeBaseUrl: Yup.string()
            .required(translations.application!.validations.required)
            .test(
                'is-strict-url',
                translations.application!.validations.invalidURL,
                (value) => validateURL(value || '')
            ),
        fullReloadInterval: isDeltaIndexingEnabled
            ? Yup.number().required(translations.application!.validations.required)
            : Yup.number().notRequired(),
        thresholdInterval: isDeltaIndexingEnabled
            ? Yup.number()
                .required(translations.application!.validations.required)
                .moreThan(0, translations.application!.validations.greaterThanZero)
                .lessThan(101, translations.application!.validations.lesserThanValue.replace('__value__', `${100}`))
            : Yup.number().notRequired(),
        imageSource: Yup.string()
            .nullable()
            .test(
                'required-when-enabled',
                translations.application!.validations.required,
                function (value) {
                    const { useStandardImageUrls } = this.parent;
                    if (!useStandardImageUrls) return true;
                    return Boolean(value && value.trim().length > 0);
                }
            ),
        thumbnailImageSource: Yup.string()
            .nullable()
            .test(
                'required-when-enabled',
                translations.application!.validations.required,
                function (value) {
                    const { useStandardImageUrls } = this.parent;
                    if (!useStandardImageUrls) return true;
                    return Boolean(value && value.trim().length > 0);
                }
            ),
        groupBySourceFieldName: Yup.string().nullable()
    })
});

export const minimumSyncPercentageValidationSchema = (translations: Partial<Translations>) => Yup.object().shape({
    minimumSyncPercentage: Yup.number()
        .required(translations.application!.validations.required)
        .moreThan(74, translations.bigCommerce!.minimumSyncPercentageValidationMessage)
        .lessThan(101, translations.bigCommerce!.minimumSyncPercentageValidationMessage),
});
