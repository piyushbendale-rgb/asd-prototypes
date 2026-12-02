import { RuleStructure } from '@/models/PersonalizationSettings';

export interface BoostRule {
    name: string;
    level: string;
    startDate: number;
    rule: RuleStructure;
    endDate?: number;
};

export interface BoostRules {
    version: number;
    rules: BoostRule[];
};
