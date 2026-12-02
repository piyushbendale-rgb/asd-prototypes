import { RuleTypeKey } from '@/components/ui/pages/personalization-settings/rules-home/rule-types';

// PROTOTYPE: new — the knowledge base article behind each rule type's "Know more" link.
// Only the general Personalization Settings article is known so far (the console's Excluded products list
// links to it too). Swap in a rule type's own article here when there is one.
const PERSONALIZATION_SETTINGS_ARTICLE = 'https://help.searchspring.net/hc/en-us/articles/360056087451-Personalization-Settings';

export const KNOWLEDGE_BASE_ARTICLES: Partial<Record<RuleTypeKey, string>> = {
    excludedProducts: PERSONALIZATION_SETTINGS_ARTICLE,
    inactiveProducts: PERSONALIZATION_SETTINGS_ARTICLE,
    boostedProducts: PERSONALIZATION_SETTINGS_ARTICLE,
    contextualGroups: PERSONALIZATION_SETTINGS_ARTICLE,
    blockedBrands: PERSONALIZATION_SETTINGS_ARTICLE,
    similarProductRules: PERSONALIZATION_SETTINGS_ARTICLE,
    crossSellProductRules: PERSONALIZATION_SETTINGS_ARTICLE,
    categoryCrossSellRules: PERSONALIZATION_SETTINGS_ARTICLE,
    brandCrossSellRules: PERSONALIZATION_SETTINGS_ARTICLE,
};
