import * as Yup from 'yup';
import { Campaign } from '@/models/Campaign';
import { Translations } from '@/store/translations/translation-types';

export const validationSchema = (translations: Partial<Translations>, contents: Campaign['contents']) =>
    Yup.object().shape({
        placement: Yup.string()
            .required(translations.application!.validations.selectABannerPlacement),

        config: Yup.object().shape({
            inlineIndex: Yup.number().nullable()
                .typeError(translations.application!.validations.numberOnly)
                .moreThan(0, translations.application!.validations.inlineBannerPosition),
        }),

        index: Yup.number()
    }).test(
        'inline-index-validation',
        translations.application!.validations.required,
        function (value) {
            const { placement, config } = value;
            const index = value.index;

            if (placement === 'inline') {
                if (!config?.inlineIndex || config.inlineIndex < 1) {
                    return this.createError({
                        path: 'config.inlineIndex',
                        message: translations.application!.validations.inlineBannerPosition,
                    });
                }

                const isDuplicate = contents.some((content) =>
                    content.index !== index
                    && content.placement === 'inline'
                    && content.config.inlineIndex + 1 === config.inlineIndex
                );

                if (isDuplicate) {
                    return this.createError({
                        path: 'config.inlineIndex',
                        message: translations.application!.validations.inlineBannerPositionAlreadyExist,
                    });
                }
            }
            return true;
        }
    ).test('require-src-for-image-or-video', translations.application!.validations.required, function (value) {
        const { type, src } = value as Campaign['contents'][0];
        if (type === 'image' || type === 'video') {
            if (!src || src.trim() === '') {
                return this.createError({
                    path: 'src',
                    message: translations.application!.validations.required,
                });
            }
        }
        return true;
    }).test('require-title-for-image-or-video', translations.application!.validations.required, function (value) {
        const { type, title } = value as Campaign['contents'][0];
        if (type === 'image' || type === 'video') {
            if (!title || title.trim() === '') {
                return this.createError({
                    path: 'title',
                    message: translations.application!.validations.required,
                });
            }
        }
        return true;
    }).test('require-alt-for-image', translations.application!.validations.required, function (value) {
        const { type, alt } = value as Campaign['contents'][0];
        if (type === 'image') {
            if (!alt || alt.trim() === '') {
                return this.createError({
                    path: 'alt',
                    message: translations.application!.validations.required,
                });
            }
        }
        return true;
    });

