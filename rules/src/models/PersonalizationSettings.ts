import { BoostRules } from '@/models/PersonalizationSettingsBoostRules';
import { BrandRules } from '@/models/PersonalizationSettingsBrandRules';
import { CategoryRules } from '@/models/PersonalizationSettingsCategoryRules';
import { ContextualGroups } from '@/models/PersonalizationSettingsContextualGroupings';
import { GlobalExclusions } from '@/models/PersonalizationSettingsGlobalExclusions';
import { GeneratorSettings } from '@/models/PersonalizationSettingsGeneratorSettings';
import { CrossSellProductRules } from '@/models/PersonalizationSettingsCrossSellProductRules';
import { SimilarProductRules } from '@/models/PersonalizationSettingsSimilarProductRules';
import { IgnoredCategories } from '@/models/PersonalizationSettingsCategorySettings';

export interface BasicRule {
    ruleType: 'basic' | '';
    field: string;
    operator: string;
    operand: string[] | number[];
};

export interface AdvancedRule {
    ruleType: 'advanced' | '';
    setType: 'all' | 'any' | 'none';
    sets: (BasicRule | AdvancedRule)[];
}

export type RuleStructure = BasicRule | AdvancedRule;

export interface ProductRule {
    blocked: string[];
    boosted: string[];
    seed: string;
};

export interface ProductRuleBuckets {
    all: ProductRule[];
    active: ProductRule[];
    inactive: ProductRule[];
    excluded: ProductRule[];
};

export interface PersonalizationSettings {
    globalExclusions: GlobalExclusions;
    contextualGroupings: ContextualGroups;
    categoryRules: CategoryRules;
    brandRules: BrandRules;
    crossSellProductRules: CrossSellProductRules;
    similarProductRules: SimilarProductRules;
    upsellFilterEnabled: boolean;
    ignoredCategories: IgnoredCategories;
    generatorSettings: GeneratorSettings;
    boostRules: BoostRules;
    id?: number;
};
