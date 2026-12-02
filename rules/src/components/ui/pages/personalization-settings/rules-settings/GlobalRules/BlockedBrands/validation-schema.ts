import * as Yup from 'yup';
import { Translations } from '@/store/translations/translation-types';
import { BrandRule } from '@/models/PersonalizationSettingsBrandRules';

export const validationSchema = (
    translations: Partial<Translations>,
    rules: BrandRule[],
    currentSelectedBlockedBrandRuleSeedProduct: string
) => {
    return Yup.object().shape({
        seed: Yup.string()
            .required(translations.personalizationSettings!.blockedBrandsMissingSeed)
            .test(
                'duplicate-seed',
                translations.personalizationSettings!.duplicateSeedProduct,
                (value) => rules
                    ?.filter(rule => rule.seed !== currentSelectedBlockedBrandRuleSeedProduct && rule.blocked.length > 0)
                    .every(item => item && item.seed !== value)
            ),
        blocked: Yup.array()
            .min(1, translations.personalizationSettings!.invalidBlockedBrand)
            .of(Yup.string())
            .test(
                'not-empty-strings',
                translations.personalizationSettings!.blockedBrandInvalid,
                (value) => value?.every(item => item && item.trim().length > 0)
            ).test(
                'no-duplicates',
                translations.personalizationSettings!.duplicateBrandProduct,
                (value) => {
                    if (!value) return true;
                    const cleaned = value.map(id => id?.trim());
                    return new Set(cleaned).size === cleaned.length;
                }
            ),
    });
};
