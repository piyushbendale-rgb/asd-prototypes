import * as Yup from 'yup';
import { Translations } from '@/store/translations/translation-types';
import { BrandRule } from '@/models/PersonalizationSettingsBrandRules';

export const validationSchema = (
    translations: Partial<Translations>,
    rules: BrandRule[],
    currentSelectedBoostedBrandRuleSeedProduct: string | null
) => {
    return Yup.object().shape({
        seed: Yup.string()
            .required(translations.personalizationSettings!.brandRulesMissingSeed)
            .test(
                'duplicate-seed',
                translations.personalizationSettings!.duplicateSeedProduct,
                (value) => rules
                    ?.filter(rule => rule.seed !== currentSelectedBoostedBrandRuleSeedProduct && rule.boosted.length > 0)
                    .every(item => item && item.seed !== value)
            ),
        boosted: Yup.array()
            .min(1, translations.personalizationSettings!.brandRulesFormMissingProducts)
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
                translations.personalizationSettings!.invalidBrandRulesFeaturedBrands,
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
                translations.personalizationSettings!.duplicateBrandProduct,
                (value) => {
                    if (!value) return true;
                    const cleaned = value.map((item) => item.id?.trim() || '');
                    return new Set(cleaned).size === cleaned.length;
                }
            ),
    });
};
