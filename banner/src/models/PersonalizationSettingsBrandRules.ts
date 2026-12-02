export interface BrandRule {
    blocked: string[];
    boosted: { id: string, min: number, max: number }[];
    seed: string;
};

export interface BrandRules {
    version: number;
    rules: BrandRule[];
};
