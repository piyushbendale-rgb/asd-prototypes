import { AdvancedRule, BasicRule } from '@/models/PersonalizationSettings';

export interface RuleGroup {
    name: string;
    type: string;
    field: string;
};

export interface BaseContextGroupRule {
    name: string;
    type: 'single' | 'multi';
}
export interface BasicContextGroupRule extends BaseContextGroupRule, BasicRule { }

export interface AdvancedContextGroupRule extends BaseContextGroupRule, AdvancedRule { }

export interface SimpleContextGroupRule extends BaseContextGroupRule {
    field?: string;
}

export type ContextualGroupRule = BasicContextGroupRule | AdvancedContextGroupRule | SimpleContextGroupRule;

export type ContextualGroup = ContextualGroupRule[];

export interface ContextualGroups {
    version: number;
    ruleGroups: ContextualGroup[];
};
