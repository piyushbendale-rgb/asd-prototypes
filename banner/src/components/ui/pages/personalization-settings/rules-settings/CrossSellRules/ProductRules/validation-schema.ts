import * as Yup from 'yup';
import { ProductRule } from '@/models/PersonalizationSettings';
import { Translations } from '@/store/translations/translation-types';

export const validationSchema = (
    translations: Partial<Translations>,
    rules: ProductRule[],
    activeTab: number,
    currentSelectedCrossSellProductRuleSeedProduct: string
) => {
    return Yup.object().shape({
        seed: Yup.string()
            .required(translations.personalizationSettings!.crossSellProductRulesMissingSeed)
            .test(
                'duplicate-seed',
                translations.personalizationSettings!.duplicateSeedProduct,
                (value) => rules
                    ?.filter(rule => rule.seed !== currentSelectedCrossSellProductRuleSeedProduct)
                    .every(item => item && item.seed !== value)
            ),
        blocked: Yup.array()
            .of(Yup.string())
            .test(
                'not-empty-strings',
                translations.personalizationSettings!.invalidBlockedProduct,
                (value) => value?.every(item => item && item.trim().length > 0)
            ).test(
                'no-duplicates',
                translations.personalizationSettings!.similarRulesFormDuplicateProduct,
                (value) => !value || value.length === new Set(value).size
            ),
        boosted: Yup.array()
            .of(Yup.string())
            .test(
                'not-empty-strings',
                translations.personalizationSettings!.invalidPinnedProduct,
                (value) => value?.every(item => item && item.trim().length > 0)
            ).test(
                'no-duplicates',
                translations.personalizationSettings!.similarRulesFormDuplicateProduct,
                (value) => !value || value.length === new Set(value).size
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
                        message: translations.personalizationSettings!.crossSellProductRulesFormMissingProducts
                    });
                }
                return true;
            }
        );
};
