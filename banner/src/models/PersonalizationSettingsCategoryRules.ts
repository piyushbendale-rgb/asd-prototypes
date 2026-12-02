export interface CategoryRule {
    blocked: string[];
    boosted: { id: string, min: number, max: number }[];
    seed: string;
};

export interface CategoryRules {
    version: number;
    rules: CategoryRule[];
};
