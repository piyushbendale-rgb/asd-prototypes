import { RootState, useAppSelector } from '@/store';
import { RuleTypeKey } from '@/components/ui/pages/personalization-settings/rules-home/rule-types';

// PROTOTYPE: counts per rule type, read from the console's existing personalization-settings slices.
// undefined = not loaded yet. Blocked brands and brand cross-sell share the brandRules list, split the
// same way BoostedBrandRules/PageContent.tsx does (rules with blocked vs. boosted brands).
export const useRuleCounts = (): Partial<Record<RuleTypeKey, number>> => {
    const globalExclusions = useAppSelector((state: RootState) => state.personalizationSettingsGlobalExclusionsState.globalExclusions);
    const boostRules = useAppSelector((state: RootState) => state.personalizationSettingsBoostRulesState.boostRules);
    const contextualGroupings = useAppSelector((state: RootState) => state.personalizationSettingsContextualGroupingsState.contextualGroupings);
    const brandRules = useAppSelector((state: RootState) => state.personalizationSettingsBrandRulesState.brandRules);
    const similarProductRules = useAppSelector((state: RootState) => state.personalizationSettingsSimilarProductRulesState.similarProductRules);
    const crossSellProductRules = useAppSelector((state: RootState) => state.personalizationSettingsCrossSellProductRulesState.crossSellProductRules);
    const categoryRules = useAppSelector((state: RootState) => state.personalizationSettingsCategoryRulesState.categoryRules);

    return {
        excludedProducts: globalExclusions?.exclusionRules?.length,
        inactiveProducts: globalExclusions?.inactiveRules?.length,
        boostedProducts: boostRules?.rules?.length,
        contextualGroups: contextualGroupings?.ruleGroups?.length,
        blockedBrands: brandRules?.rules?.filter((rule) => rule.blocked?.length > 0).length,
        similarProductRules: similarProductRules?.rules?.length,
        crossSellProductRules: crossSellProductRules?.rules?.length,
        categoryCrossSellRules: categoryRules?.rules?.length,
        brandCrossSellRules: brandRules?.rules?.filter((rule) => rule.boosted?.length > 0).length,
    };
};
