import * as Yup from 'yup';
import { FeedStreamingMode } from '@/enums/streaming-mode';
import { Translations } from '@/store/translations/translation-types';

export const validationSchema = (translations: Partial<Translations>, streamingMode: FeedStreamingMode) => Yup.object().shape({
    updateIntervalMinutes: streamingMode === FeedStreamingMode.WEBHOOK
        ? Yup.number().notRequired()
        : Yup.number().required(
            translations.adobeCommerce!.scheduleIntervalValidationMessage
        ),
    allowedIndexRetryCount: Yup.string()
        .matches(/^[0-9]*$/, translations.adobeCommerce!.onlyNumbersAllowed),
    formatConfig: Yup.object().shape({
        groupBySourceFieldName: Yup.string().nullable(),
        thumbWidth: streamingMode === FeedStreamingMode.WEBHOOK
            ? Yup.mixed().nullable().notRequired()
            : Yup.number()
                .required(translations.application!.validations.required)
                .typeError(translations.adobeCommerce!.onlyNumbersAllowed)
                .positive(translations.application!.validations.positiveNumberOnly)
                .min(1, translations.application!.validations.minLength)
                .max(7680, translations.application!.validations.lesserThanValue.replace('__value__', '7680')),

        thumbHeight: streamingMode === FeedStreamingMode.WEBHOOK
            ? Yup.mixed().nullable().notRequired()
            : Yup.number()
                .required(translations.application!.validations.required)
                .typeError(translations.adobeCommerce!.onlyNumbersAllowed)
                .positive(translations.application!.validations.positiveNumberOnly)
                .min(1, translations.application!.validations.minLength)
                .max(4320, translations.application!.validations.lesserThanValue.replace('__value__', '4320')),

        multiValuedSeparator: streamingMode === FeedStreamingMode.WEBHOOK
            ? Yup.string().notRequired()
            : Yup.string().required(translations.application!.validations.required),
        hierarchySeparator: streamingMode === FeedStreamingMode.WEBHOOK
            ? Yup.string().notRequired()
            : Yup.string().required(translations.application!.validations.required),
        store: streamingMode === FeedStreamingMode.WEBHOOK
            ? Yup.string().notRequired()
            : Yup.string().required(translations.application!.validations.required),
    })
});

export const minimumSyncPercentageValidationSchema = (translations: Partial<Translations>) => Yup.object().shape({
    minimumSyncPercentage: Yup.number()
        .required(translations.application!.validations.required)
        .moreThan(74, translations.adobeCommerce!.minimumSyncPercentageValidationMessage)
        .lessThan(101, translations.adobeCommerce!.minimumSyncPercentageValidationMessage),
});
