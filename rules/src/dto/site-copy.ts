import { CopyWebsiteOption } from '@/enums/copy-site-search';

export interface NewWebsiteData {
    domainName: string;
    currencyCode: string;
    industry: string;
    platform: string;
    implementationType: string;
    clusters: Array<number>;
}

export interface StartSiteCopyRequestSchema {
    siteId?: string;
    sourceSiteId: string;
    targetSiteId?: string | null;
    newWebsiteData?: NewWebsiteData;
    migration: boolean;
    copyFeatures: CopyWebsiteOption[];
}

export interface StartSiteCopyResponseSchema {
    jobId: string;
    message: string;
}
