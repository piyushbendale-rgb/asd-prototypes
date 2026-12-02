interface Pagination {
    totalResults: number,
    begin: number,
    end: number,
    currentPage: number,
    totalPages: number,
    previousPage: number,
    nextPage: number,
    perPage: number,
    defaultPerPage: number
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

export interface FacetValue {
    active: boolean,
    type?: string,
    value: string,
    low?: string,
    high?: string,
    label: string,
    count?: number
    level?: number
};

export interface Facet {
    collapse: number,
    facet_active: number,
    field: string,
    label: string,
    multiple: string,
    type: string,
    values: Array<FacetValue>,
    hierarchyDelimiter: string, //TODO: can this be enum?
    step: number,
    active: Array<number>,
    range: Array<number>,
    format: string
};

interface Filter {
    field: string,
    label: string,
    value: string,
    filterLabel: string,
    filterValue: string,
};

interface Merchandising {
    redirect: string;
    is_elevated: string[];
    elevated: string[];
    removed: string[];
    productSlotMap?: Record<string, number>;
}

export interface Product {
    uid: string;
    sku: string;
    name: string;
    price: string;
    groupId: string;
    thumbnailImageUrl: string;
    parentImageUrl?: string;
    matchedImageUrl?: string;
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
};
export interface SearchProducts {
    pagination: Pagination,
    facets: Array<Facet>,
    filterSummary: Array<Filter>,
    results: Array<Product>,
    merchandising: Merchandising,
    hybridSearchSignals?: Array<string>,
    boostMatches?: BoostMatches,
};

export interface ProductSearchResultList {
    results: Product[];
    resultsById: Record<string, Product>;
};
