
export interface ValidateSourceSiteRequestSchema {
    siteId: string;
    migration: boolean;
};

export interface ValidateSourceSiteResponseSchema {
    description: boolean;
};
