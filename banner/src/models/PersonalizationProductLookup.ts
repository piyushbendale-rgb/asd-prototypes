export interface PersonalizationProductLookup {
    sku: string;
    id: string;
    name: string;
    imageLink: string;
    siblingIds?: string[];
    exclusionCause?: string[];
    /* Added for frontend evaluation */
    isInactive: boolean;
    isExcluded: boolean;
};
