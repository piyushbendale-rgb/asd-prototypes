export interface PreviewCopyCampaignDetailsRequestSchema {
    sourceSiteID: string,
    siteIDs: string[],
    actions: string[],
    campaignID: number,
};

export interface InitiateCopyCampaignJobRequestSchema {
    targetSiteCampaigns: Array<{
        siteID: string,
        campaignID: number | null,
        overwrite: boolean
    }>,
    actions: string[],
    campaignID: number
};
