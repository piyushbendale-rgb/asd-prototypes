import { RuleStructure } from '@/models/PersonalizationSettings';

export type ExclusionRule = ({ name: string } & RuleStructure);
export type InactiveRule = ({ name: string } & RuleStructure);

export interface GlobalExclusions {
    version: number;
    exclusionRules: ExclusionRule[];
    inactiveRules: InactiveRule[];
};
