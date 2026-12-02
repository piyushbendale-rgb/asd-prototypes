export interface GetSearchSpringWebsiteInfoResponseSchema {
    domainName: string;
    currencyCode: string;
    industry: string;
    platform: string;
    implementationType: string;
};

export interface GetSearchSpringWebsiteListResponseSchema {
    id: number;
    siteId: string;
    key: string;
    enabled: boolean;
    offline: boolean;
    name: string;
    domainName: string;
    indexLocation: string;
    internalUserIps: string | null;
    secretKey: string | null;
    enableCompare: boolean;
    wizardStep: number;
    setup: number;
    affiliateId: number;
    platform: string;
    createdDate: string | null;
    updatedDate: string | null;
    disabledAt: string | null;
    priorityType: string;
    currencyCode: string;
    createdBy: string;
    updatedBy: string;
    industry: string;
};
