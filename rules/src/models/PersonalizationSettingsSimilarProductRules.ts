import { ProductRule } from '@/models/PersonalizationSettings';

export interface SimilarProductRules {
    version: number;
    rules: ProductRule[];
};

export interface UpsellFilterSettings {
    upsellFilterEnabled: boolean;
}
