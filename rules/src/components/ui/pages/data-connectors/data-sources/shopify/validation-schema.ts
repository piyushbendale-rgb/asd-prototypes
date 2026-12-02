import * as Yup from 'yup';
import { FeedNameType } from '@/enums/feed-name-type';
import { Translations } from '@/store/translations/translation-types';

export const validationSchema = (translations: Partial<Translations>, hasBlogs: boolean, hasLocations: boolean, isDeltaIndexingEnabled: boolean) =>
    Yup.object().shape({
        updateIntervalMinutes: Yup.number()
            .required(translations.shopify!.scheduleIntervalValidationMessage),
        name: Yup.string()
            .required(translations.application!.validations.required),
        allowedIndexRetryCount: Yup.string()
            .matches(/^[0-9]*$/, translations.shopify!.onlyNumbersAllowed),
        formatConfig: Yup.object().shape({
            pageSize: Yup.number()
                .required(translations.application!.validations.required)
                .moreThan(0, translations.application!.validations.greaterThanZero)
                .lessThan(251, translations.application!.validations.lesserThanValue.replace('__value__', `${250}`)),
            blogTitle: Yup.array()
                .of(Yup.string())
                .nullable()
                .test(
                    'blog-title-required',
                    translations.application!.validations.required,
                    function (value) {
                        const rootValues = this.from?.[1]?.value;
                        const { name } = rootValues || {};

                        if (name !== FeedNameType.BLOG || !hasBlogs) {
                            return true;
                        }

                        return Array.isArray(value) && value.length > 0;
                    }
                ),
            locationIds: Yup.array()
                .test(
                    'location-required',
                    translations.shopify!.locationContextValidationMessage,
                    function (value) {
                        const rootValues = this.from?.[1]?.value;
                        const { name } = rootValues || {};

                        if (name !== FeedNameType.CATALOG || !hasLocations) {
                            return true;
                        }
                        return (
                            !this.parent.useLocationContext ||
                            (Array.isArray(value) && value.length > 0)
                        );
                    }
                ),
            excludeColumnList: Yup.string()
                .nullable()
                .test(
                    'exclude-column-list-no-trailing-commas',
                    translations.application!.validations.noTrailingCommas,
                    function (value) {
                        const rootValues = this.from?.[1]?.value;
                        const { name } = rootValues || {};

                        if (name !== FeedNameType.CATALOG || !value) {
                            return true;
                        }

                        return /^\s*[^,\s][^,]*?(?:\s*,\s*[^,\s][^,]*?)*\s*$/.test(value);
                    }
                )
                .test(
                    'exclude-column-list-no-special-characters',
                    translations.application!.validations.noSpecialCharacters,
                    function (value) {
                        const rootValues = this.from?.[1]?.value;
                        const { name } = rootValues || {};

                        if (name !== FeedNameType.CATALOG || !value) {
                            return true;
                        }

                        return /^[a-zA-Z0-9 ]+(?:\s*,\s*[a-zA-Z0-9 ]+)*$/.test(value);
                    }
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
            metaFieldNamespaceWhitelistArr: Yup.array().test(
                'metaField-required',
                translations.application!.validations.required,
                function (value) {
                    const custom = this.parent.customMetaFieldNamespaceWhitelistArr;
                    return (
                        !this.parent.includeMetaFields ||
                        (Array.isArray(value) &&
                            value.some(item => item?.key?.trim() && item?.namespace?.trim())) ||
                        (Array.isArray(custom) &&
                            custom.some(item => item?.key?.trim() && item?.namespace?.trim()))
                    );
                }
            ),
            variantMetaFieldNamespaceWhitelistArr: Yup.array().test(
                'variantMetaField-required',
                translations.application!.validations.required,
                function (value) {
                    const custom = this.parent.customVariantMetaFieldNamespaceWhitelistArr;
                    return (
                        !this.parent.includeVariantMetaFields ||
                        (Array.isArray(value) &&
                            value.some(item => item?.key?.trim() && item?.namespace?.trim())) ||
                        (Array.isArray(custom) &&
                            custom.some(item => item?.key?.trim() && item?.namespace?.trim()))
                    );
                }
            ),
            customMetaFieldNamespaceWhitelistArr: Yup.array().of(
                Yup.object({
                    key: Yup.string().trim()
                        .test(
                            'key-required',
                            translations.application!.validations.required,
                            function (value) {
                                return !!value?.trim() || !this.parent.namespace?.trim();
                            }
                        ),
                    namespace: Yup.string().trim()
                        .test(
                            'namespace-required',
                            translations.application!.validations.required,
                            function (value) {
                                return !!value?.trim() || !this.parent.key?.trim();
                            }
                        ),
                })
            ),
            customVariantMetaFieldNamespaceWhitelistArr: Yup.array().of(
                Yup.object({
                    key: Yup.string().trim()
                        .test(
                            'key-required',
                            translations.application!.validations.required,
                            function (value) {
                                return !!value?.trim() || !this.parent.namespace?.trim();
                            }
                        ),
                    namespace: Yup.string().trim()
                        .test(
                            'namespace-required',
                            translations.application!.validations.required,
                            function (value) {
                                return !!value?.trim() || !this.parent.key?.trim();
                            }
                        ),
                })
            ),
            groupBySourceFieldName: Yup.string()
                .nullable()
                .test(
                    'not-same-as-swatch',
                    translations.shopify!.groupByVariantSwatchConflictMessage,
                    function (value) {
                        if (!value) return true;
                        const { swatchOptionSourceFieldNames } = this.parent;
                        const swatchList = (swatchOptionSourceFieldNames ?? '')
                            .split(',')
                            .map((s: string) => s.trim().toLowerCase())
                            .filter(Boolean);
                        return !swatchList.includes(value.trim().toLowerCase());
                    }
                ),
        }),
    });

export const minimumSyncPercentageValidationSchema = (translations: Partial<Translations>) => Yup.object().shape({
    minimumSyncPercentage: Yup.number()
        .required(translations.application!.validations.required)
        .moreThan(74, translations.shopify!.minimumSyncPercentageValidationMessage)
        .lessThan(101, translations.shopify!.minimumSyncPercentageValidationMessage),
});
