// PROTOTYPE: new — pieces shared by the Recommendation Rules home table and the per-rule-type pages:
// the group icon, the "Shown in" chips and the URL of each rule type's page.
import React from 'react';
import Language from '@mui/icons-material/Language';
import KeepIcon from '@/assets/images/rules-home/keep.svg';
import CompareArrows from '@mui/icons-material/CompareArrows';
import AddShoppingCart from '@mui/icons-material/AddShoppingCart';
import InstantMixIcon from '@/assets/images/rules-home/instant-mix.svg';
import { RuleGroup, RuleGroupIcon, ruleGroups, RuleType, RuleTypeKey, ShownIn } from '@/components/ui/pages/personalization-settings/rules-home/rule-types';

export const RULES_HOME_PATH = '/personalization-settings/rules-settings';

export const shownInIcons: Record<ShownIn, React.ReactNode> = {
    global: <Language />,
    similar: <CompareArrows />,
    crossSell: <AddShoppingCart />,
};

export const shownInLabelKeys: Record<ShownIn, string> = {
    global: 'shownInGlobal',
    similar: 'shownInSimilar',
    crossSell: 'shownInCrossSell',
};

export const GroupIcon: React.FC<{ icon: RuleGroupIcon; size?: number }> = ({ icon, size = 18 }) => {
    if (icon === 'keep') return <KeepIcon width={size} height={size} />;
    if (icon === 'instantMix') return <InstantMixIcon width={size} height={size} />;
    const Icon = icon;
    return <Icon />;
};

// URL slug of each rule type's own page (/personalization-settings/rules-settings/<slug>).
export const RULE_TYPE_SLUGS: Partial<Record<RuleTypeKey, string>> = {
    excludedProducts: 'excluded-products',
    inactiveProducts: 'inactive-products',
    boostedProducts: 'boosted-products',
    contextualGroups: 'contextual-groups',
    blockedBrands: 'blocked-brands',
    similarProductRules: 'similar-product-rules',
    crossSellProductRules: 'cross-sell-product-rules',
    categoryCrossSellRules: 'category-cross-sell-rules',
    brandCrossSellRules: 'brand-cross-sell-rules',
};

// ?create=1 opens the rule type's create form as soon as the page has loaded.
export const ruleTypePath = (key: RuleTypeKey, create = false) =>
    `${RULES_HOME_PATH}/${RULE_TYPE_SLUGS[key]}${create ? '?create=1' : ''}`;

export const findRuleType = (slug: string): { group: RuleGroup; ruleType: RuleType } | undefined => {
    for (const group of ruleGroups) {
        const ruleType = group.ruleTypes.find((r) => RULE_TYPE_SLUGS[r.key] === slug);
        if (ruleType) return { group, ruleType };
    }
    return undefined;
};
