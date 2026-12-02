export interface CopyCampaignPreviewDetail {
    siteID: string;
    suggestedAction: string;
    reasons: {
        code: string;
        message: string;
    };
    existingCampaignID: number | null;
    selectable: boolean;
};
