import * as Yup from 'yup';
import { Translations } from '@/store/translations/translation-types';
import { CategoryRule } from '@/models/PersonalizationSettingsCategoryRules';

export const validationSchema = (
    translations: Partial<Translations>,
    rules: CategoryRule[],
    currentSelectedCategoryRuleSeedProduct: string,
    activeTab: number
) => {
    return Yup.object().shape({
        seed: Yup.string()
            .required(translations.personalizationSettings!.categoryRulesMissingSeed)
            .test(
                'duplicate-seed',
                translations.personalizationSettings!.duplicateSeedProduct,
                (value) => rules
                    ?.filter(rule => rule.seed !== currentSelectedCategoryRuleSeedProduct)
                    .every(item => item && item.seed !== value)
            ),
        blocked: Yup.array()
            .of(Yup.string())
            .test(
                'not-empty-strings',
                translations.personalizationSettings!.invalidBlockedcategoriesProduct,
                (value) => value?.every(item => item && item.trim().length > 0)
            ).test(
                'no-duplicates',
                translations.personalizationSettings!.duplicateCategoryProduct,
                (value) => {
                    if (!value) return true;
                    const cleaned = value.map((item) => item?.trim() || '');
                    return new Set(cleaned).size === cleaned.length;
                }
            ),
        boosted: Yup.array()
            .of(Yup.object().shape({
                id: Yup.string(),
                min: Yup.number(),
                max: Yup.number(),
            })
                .test(
                    'min-less-than-max',
                    translations.personalizationSettings!.minShouldBeLessThanMax,
                    (item) => {
                        const { min, max } = item;

                        if (typeof min !== 'number' || typeof max !== 'number') {
                            return true;
                        }

                        return min <= max;
                    }
                ))
            .test(
                'not-empty-strings',
                translations.personalizationSettings!.invalidPinnedCategoryProduct,
                (value) => value?.every(item => item?.id && item.id.trim().length > 0)
            ).test('total-not-exceeding-20',
                translations.personalizationSettings!.maxMinValueTotal,
                function (value: any) {
                    const TARGET_TOTAL = 20;
                    const combinedSum = value?.reduce((accumulator: any, item: { min: number; }) => {
                        const minVal = item.min || 0;
                        return accumulator + minVal;
                    }, 0);

                    if (combinedSum > TARGET_TOTAL) {
                        return this.createError({
                            message: translations.personalizationSettings!.maxMinValueTotal,
                        });
                    }
                    return true;
                }
            ).test(
                'no-duplicates',
                translations.personalizationSettings!.duplicateCategoryProduct,
                (value) => {
                    if (!value) return true;
                    const cleaned = value.map((item) => item.id?.trim() || '');
                    return new Set(cleaned).size === cleaned.length;
                }
            ),
    })
        .test(
            'at-least-one-item',
            'You must have at least one product in either Boosted or Blocked list.',
            function (value) {
                const { blocked, boosted } = value;
                const hasBlockedItems = blocked && blocked.length > 0;
                const hasBoostedItems = boosted && boosted.length > 0;

                if (!hasBlockedItems && !hasBoostedItems) {
                    return this.createError({
                        path: activeTab === 0 ? 'boosted' : 'blocked',
                        message: translations.personalizationSettings!.categoryRulesFormMissingProducts
                    });
                }
                return true;
            }
        );
};
