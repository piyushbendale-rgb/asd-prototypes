import * as Yup from 'yup';
import { AddedProducts, Content, Slots } from '@/models/Campaign';
import { Translations } from '@/store/translations/translation-types';
import { MaxSlotsPositionAvailable } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/constants';

export const validationSchema = (addedProducts: AddedProducts[], contents: Content[] = [], translations: Partial<Translations>, validateBoosts: boolean) => {
    return Yup.object({
        slots: Yup.array().of(
            Yup.object({
                positions: Yup.lazy((value) => {
                    if (typeof value === 'string') {
                        return Yup.string()
                            .matches(/^\d+-\d+$/, translations.campaignEditor!.invalidFormatValidationMessage);
                    }

                    return Yup.array()
                        .required(translations.application!.validations.required)
                        .test(
                            'positive-values',
                            translations.application!.validations.positiveNumberOnly,
                            (positions) => {
                                if (!positions) return true;
                                return positions.every(position => position >= 0);
                            }
                        )
                        .test(
                            'consecutive-range',
                            function (positions = []) {
                                if (positions.length <= 1) return true;

                                if (positions.some((position) => position && position >= MaxSlotsPositionAvailable)) {
                                    return this.createError({
                                        message: translations.campaignEditor!.MaxProductPerSlotLimit
                                    });
                                }

                                const isValid = positions && positions.length > 1 && positions.every(
                                    (position, index) =>
                                        index === 0 ||
                                        position === (positions[index - 1] ?? 0) + 1
                                );

                                if (!isValid) {
                                    return this.createError({
                                        message: translations.campaignEditor!.slotValidationPositionsReverseOrder
                                    });
                                }

                                return true;
                            }
                        )
                        .min(1, translations.campaignEditor!.slotValidationMinPositions)
                        .max(20, translations.campaignEditor!.slotValidationMaxProducts)
                        .test('no-duplicate', translations.campaignEditor!.slotValidationDuplicatePositions, (positions) => {
                            if (!positions) return true;
                            return new Set(positions).size === positions.length;
                        })
                        .test('blocked', function (positions) {
                            if (!positions || positions.length === 0) return true;

                            // Check if positions is more than 100 index
                            if (positions.some((position) => position && position >= MaxSlotsPositionAvailable)) {
                                return this.createError({
                                    message: translations.campaignEditor!.MaxProductPerSlotLimit
                                });
                            }

                            // Find if any banners exist at these positions
                            const conflictingBanners = positions.filter(position =>
                                contents.some(
                                    content =>
                                        content.config?.inlineIndex === position &&
                                        content.config?.slotIndex !== this.parent.index
                                )
                            );

                            const conflictingProducts = positions.filter(position =>
                                addedProducts.some(
                                    product =>
                                        conflictingBanners.length > 0
                                            ? product.position === position :
                                            product.position === position
                                            && product.slotIndex !== this.parent.index
                                )
                            );

                            // Find if new size already contains a banner or product that is now being removed
                            const newSet = new Set(positions);
                            const orphanedBanners = contents.filter(
                                content =>
                                    content.config?.slotIndex === this.parent.index
                                    && content.config?.inlineIndex !== undefined
                                    && !newSet.has(content.config.inlineIndex)
                            );
                            const orphanedProducts = addedProducts.filter(
                                product =>
                                    product.slotIndex === this.parent.index
                                    && !newSet.has(product.position)
                            );

                            if (conflictingBanners.length > 0 || conflictingProducts.length > 0) {
                                return this.createError({
                                    message: translations.campaignEditor!.slotValidationPositionsReserved.replace(
                                        '__positions__',
                                        (p => p.length > 3 ? p.slice(0, 3).join(', ') + '...' : p.join(', '))(conflictingBanners.concat(conflictingProducts).map(p => (p ?? 0) + 1))
                                    )
                                });
                            }

                            if (orphanedBanners.length > 0 || orphanedProducts.length > 0) {
                                return this.createError({
                                    message: translations.campaignEditor!.slotCreateInfoOrphanedMessage
                                });
                            }

                            // Find if slot contains only inline banners
                            const slotInlineBanners = contents.filter(
                                content =>
                                    content.config?.slotIndex === this.parent.index &&
                                    content.config?.inlineIndex !== undefined
                            );

                            if(slotInlineBanners.length === positions.length) {
                                return this.createError({
                                    message: translations.campaignEditor!.slotValidationPositionsOnlyInlineBanners
                                });
                            }

                            return true;
                        })
                        .test('overlap', function (positions) {
                            if (!positions || positions.length === 0) return true;

                            const { slots: contextSlots } = this.options.context as { slots?: Slots[] } || {};
                            const currentIndex = (this.options as { index?: number }).index;

                            if (!contextSlots) return true;

                            const otherPositions = contextSlots
                                .filter((_: unknown, i: number) => i !== currentIndex)
                                .flatMap((s) => s.positions || []);

                            const conflictingPositions = positions.filter(pos =>
                                otherPositions.includes(pos ?? 0)
                            );

                            if (conflictingPositions.length > 0) {
                                return this.createError({
                                    message: translations.campaignEditor!.slotValidationPositionInUse.replace(
                                        '__position__',
                                        (p => p.length > 3 ? `${p.slice(0, 2).join(', ')} .... ${p[p.length - 1]}` : p.join(', '))(conflictingPositions.map(p => (p ?? 0) + 1))
                                    )
                                });
                            }

                            return true;
                        });
                }),
                boosts: Yup.array()
                    .of(
                        Yup.object().shape({
                            field: Yup.string().required(),
                            operand: Yup.lazy((_value, context) => {
                                if (!validateBoosts) {
                                    return Yup.mixed().notRequired();
                                }

                                const op = context?.parent?.operator;
                                const direction = context?.parent?.direction;

                                if (direction === 'desc' || direction === 'asc') {
                                    return Yup.mixed().notRequired();
                                }

                                if (op === '=' || op === '!=') {
                                    return Yup.array()
                                        .of(Yup.string().required(translations.application!.validations.required))
                                        .required(translations.application!.validations.required)
                                        .min(1, translations.application!.validations.required);
                                }

                                return Yup.mixed().test(
                                    'is-string-or-number',
                                    translations.application!.validations.required,
                                    (val) =>
                                        typeof val === 'number' ||
                                        (Array.isArray(val) && val.length === 0)
                                );
                            }),
                        })
                    )
                    .when([], {
                        is: () => validateBoosts,
                        then: (schema) =>
                            schema
                                .required(translations.application!.validations.required)
                                .min(1, translations.application!.validations.required),
                        otherwise: (schema) => schema.notRequired(),
                    }),
            })
        ).default([])
            .notRequired()
    });
};
