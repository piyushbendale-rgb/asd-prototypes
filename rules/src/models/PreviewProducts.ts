interface Pagination {
    totalResults: number;
    begin: number;
    end: number;
    currentPage: number;
    totalPages: number;
    previousPage: number;
    nextPage: number;
    perPage: number;
    defaultPerPage: number;
};

interface BoostMatches {
    idField: string,
    rules: Array<{
        type: string,
        field: string,
        operator: string,
        operand: Array<string>,
        productIds: Array<string>
    }>
}

export interface SortingOption {
    field: string;
    direction: string;
    label: string;
    active?: number;
};

export interface Product {
    explain?: {
        enrichments?: {
            nouns: Array<string>;
        };
        match?: {
            fields: Array<{
                field: string;
                matches: Array<{
                    q: string;
                    analyzed: boolean;
                    partial: boolean;
                    reason?: {
                        type: string;
                        source: string[];
                    }
                }>;
            }>;
        };
        awareness?: {
            productType: {
                [key: string]: any;
            }
        }
        originTimestamp?: string;
        [key: string]: any;
    };
    variants?: {
        optionConfig?: {
            color?: {
                preferences: Array<string>;
                count: number;
                type: string;
            };
        };
        data?: Array<{
            attributes?: {
                inventory_quantity: number;
            };
            badges?: Array<string>;
            options?: {
                color?: {
                    value: string;
                }
            };
            mappings?: {
                core?: {
                    available: boolean;
                    imageUrl: string;
                    id: string;
                    msrp: number;
                    name: string;
                    price: number;
                    sku: number;
                    thumbnailImageUrl: string;
                    uid: string;
                    url: string;
                }
            };
        }>
    };
    [key: string]: any;
}

export interface FacetValue {
    active: boolean;
    type?: string;
    value: string;
    level?: number;
    low?: string;
    high?: string;
    label?: string;
    count?: number
}

export interface Facet {
    collapse: number;
    facet_active: number;
    field: string;
    label: string;
    multiple: string;
    type: string;
    values: Array<FacetValue>;
    hierarchyDelimiter: string; //TODO: can this be enum?
    step: number;
    active: Array<number>;
    range: Array<number>;
    format: string;
}

export interface Filter {
    field: string;
    label: string;
    value: string | { rangeHigh: string; rangeLow: string };
    filterLabel: string;
    filterValue: string;
}

interface Experiment {
    parentCampaignId: string;
    experimentId: string;
    variationId: string;
    campaignId: string;
    parentCampaignName: string;
    variationName: string;
}

interface TriggeredCampaign {
    id: string;
    title: string;
    type: string
}

interface Slot {
    label: string;
    index: number;
    configuredPositions: Array<number>;
    renderedPositions: Array<number>;
    sorts: Array<{
        phase: string;
        sorts: Array<{
            field: string;
            direction?: string;
            operand?: any;
            operator?: string;
            reason: string;
        }>
    }>;
}

interface Merchandising {
    redirect: string;
    is_elevated: any;
    elevated: Array<string>;
    removed: Array<string>;
    content: Record<string, any>;
    facets: Array<string>;
    facetsHide: Array<string>;
    experiments: Array<Experiment>;
    variants: any[];
    personalized: boolean;
    triggeredCampaigns: Array<TriggeredCampaign>;
    slots: Array<Slot>;
    productSlotMap: Record<string, number>;
    [key: string]: any;
}

interface Synonyms {
    query: string;
    queryTimeSynonyms: Array<{
        replacement: string;
        original: string;
        type: string;
    }>;
    rawQuery: string
};

interface DidYouMean {
    query: string;
    highlighted: string
}

interface Query {
    matchType: string;
    original: string;
    corrected: string;
}

interface Explain {
    mode: Record<string, string>;
    sorts: Array<{
        phase: string;
        sorts: Array<{
            field: string;
            direction?: string;
            operand?: any;
            operator?: string;
            reason: string;
        }>
    }>;
    slots: Array<Slot>;
    results: Array<Record<string, any>>;
    merchandising: Record<string, any>;
    legend: {
        score: Record<string, { label: string, desc: string }>,
        sort: any
    };
    maxScore: number;
    queryTerms: number;
    truncated: boolean;
}

export interface PreviewProducts {
    boostMatches: BoostMatches;
    pagination: Pagination;
    sorting: { options: Array<SortingOption> };
    resultLayout: string;
    results: Array<Product>;
    facets: Array<Facet>;
    filterSummary: Array<Filter>;
    merchandising: Merchandising;
    synonymData: Synonyms;
    didYouMean: DidYouMean;
    query: Query;
    debug: { explain: Explain; };
    searchQuery: string;
    hasUnpinningRules: boolean;
    hybridSearchSignals: Array<string>
};
