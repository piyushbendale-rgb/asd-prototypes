import { RecommendationType } from '@/enums/rec-type';

export type CategoryType = { id: string; name: string };

export interface LayoutSettings {
    mobileBreakPoint: string;
    desktop: {
        recsPerRow: number;
        numRows: number;
        cellPadding: string;
    },
    mobile: {
        recsPerRow: number;
        numRows: number;
        cellPadding: string;
    },
    version?: number;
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


export interface CampaignType {
    name: string;
    label: string;
    description: string;
    recTypes: string[];
}

export interface MarketingAutomationProvider {
    name: string;
    label: string;
    campaignTypes: CampaignType[];
}

export interface ProductCardTag {
    templateName: string;
    displayLabel: string;
    integrationType: string;
    isGlobal: boolean;
}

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
    withRecInfo: boolean;
    tags: string[];
    product?: string;
    categories?: string[];
    brands?: string[];
    limits?: number[];
    filters?: { field: string, type: string; values: string[] | number[] }[],
    beacon?: boolean;
    profiles?: RecommendProductProfile[];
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

export interface Presets {
    limit: number | null;
    categories: string[] | null;
    brands: string[] | null;
    blockedItems: string[] | null;
    dedupe: boolean | null;
    searchTerm: string | null;
}

export interface RecommendationProductResponse {
    results: {
        mappings: Mappings;
        recInfo: RecsInfo;
    }[]
};

export interface PreviewHtmlRequestType {
    productCardTag: string;
    layoutSettings: LayoutSettings;
}

export interface IntegrationHtmlRequestType {
    marketingAutomationProvider: string;
    platform: string;
    tag: string;
    layoutSettings: LayoutSettings;
}

export interface PinningRule {
    type: string;
    uid: string;
    slot: number;
    float?: boolean;
}

export interface EmailRecommendationProfile {
    id?: number;
    userId: number;
    tag: string;
    label: string;
    emailType: string;
    recType: string;
    emailServiceProvider: string;
    messagingProviderSyncedAt: string;
    platform: string;
    productCardTag: string;
    precision: string;
    trendingType: string | null;
    boost: Boost;
    filter: Filter;
    status: string;
    updatedAt?: string;
    layoutSettings: LayoutSettings;
    numProducts?: number;
    presets?: Presets | null;
    pinningRules?: PinningRule[];
}
