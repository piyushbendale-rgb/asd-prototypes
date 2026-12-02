import { CopyCampaignJobStatus } from '@/enums/copy-campaign-job-status';

export interface CopyCampaignJobSummary {
    jobID: string;
    jobDetailID: string;
    siteID: string;
    campaignID: number;
    campaignName: string;
    campaignType: string;
    status: CopyCampaignJobStatus;
    copyDate: string;
    copiedBy: string;
};
