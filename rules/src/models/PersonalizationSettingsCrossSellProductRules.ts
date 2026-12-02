import { ProductRule } from '@/models/PersonalizationSettings';

export interface CrossSellProductRules {
    version: number;
    rules: ProductRule[];
};
