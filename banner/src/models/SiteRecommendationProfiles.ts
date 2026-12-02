import { RecommendationType } from '@/enums/rec-type';

export type CategoryType = { id: string; name: string };

export interface SelectedProductType {
    id: string;
    name?: string;
    imageUrl?: string;
    categories?: CategoryType[];
    brand?: string;
    totalViews?: number;
    totalSales?: number;
    contextualTags?: string[];
    sku?: string;
    price?: number;
    exclusions?: string;
    boosts?: string[];
    recType?: RecommendationType;
    numCommon?: number;
}

export interface BoostRule {
    field: string;
    operator?: string;
    operand?: Array<string | number>;
    direction?: string;
    beaconBoost?: boolean;
}

export interface Boost {
    rules: BoostRule[];
}

export interface FilterRule {
    field: string;
    operator?: string;
    operand: string[] | number[];
    betweenValue?: string;
}

export interface Filter {
    rules: FilterRule[];
    multi: string;
}

export interface RecommendationProductType {
    id: string;
    name: string;
    imageUrl: string;
    sku: string;
    price: string;
    recType?: RecommendationType;
    numCommon?: number;
}

export interface RecommendProductProfile {
    tag?: string;
    limit?: number;
    categories?: string[];
    brands?: string[];
    blockedItems?: string[];
    dedupe?: boolean;
    filters?: {
        field: string;
        type: string;
        values: string[] | number[];
    }[];
    SearchTerm: string;
}

export interface RecommendProductRequestBody {
    profiles?: RecommendProductProfile[];
    withRecInfo: boolean;
    tags?: string[];
    product?: string;
    categories?: string[];
    brands?: string[];
    limits?: number[];
    filters?: { field: string, type: string; values: string[] | number[] }[],
    beacon?: boolean;
}

interface CoreAttributes {
    uid: string;
    name: string;
    sku: string;
    msrp: number;
    price: number;
    thumbnailImageUrl: string;
    url: string;
    rating: string;
    brand: string;
    imageUrl: string;
    ratingCount: number;
}

interface Mappings {
    core: CoreAttributes;
}

interface RecsInfo {
    recType: RecommendationType;
    numCommon?: number;
}

export interface RecommendationProductResponse {
    results: {
        mappings: Mappings;
        recInfo: RecsInfo;
        bundleSeed?: boolean;
    }[]
};

export interface Presets {
    limit: number | null;
    categories: string[] | null;
    brands: string[] | null;
    blockedItems: string[] | null;
    dedupe: boolean | null;
    searchTerm: string | null;
}

export interface PinningRule {
    type: string;
    uid: string;
    slot: number;
    float?: boolean;
}

export interface SiteRecommendationProfile {
    id?: number;
    userId: number;
    tag: string;
    label: string;
    placement: string;
    recType: string; //TODO: To support enums on types and update wherever this is used. @Harsimran to loo into this.
    maxBundleSize?: null;
    bundleVersionId?: number;
    threshold: number;
    precision: string;
    trendingType?: string | null;
    customType?: string;
    boost: Boost;
    filter: Filter;
    status: string;
    updatedAt?: string;
    params: Record<string, any>;
    presets?: Presets | null;
    pinningRules?: PinningRule[];
    tags?: string[];
    lastSearches?: string[];
}
