export type InsightsHubCampaign = {
    campaignId: number;
    title: string;
    views: number;
    clicks: number;
    revenue: number;
    avgAov?: number;
};

export type InsightsHubByDay = {
    currency: string;
    topPerformers: InsightsHubCampaign[];
    needsAttention: InsightsHubCampaign[];
};
