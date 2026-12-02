
import { CampaignTriggerType } from '@/enums/campaign-editor';
import FeaturePermissionName from '@/enums/feature-permission-name';

export const campaignContexts: Array<{
    key: CampaignTriggerType; type:
    'search'
    | 'category'
    | 'location'
    | 'landing'
    | 'segment';
    permission: string;
    link: string;
}> = [
        {
            key: CampaignTriggerType.SEARCH,
            type: 'search',
            link: '',
            permission: ''
        },
        {
            key: CampaignTriggerType.FILTER,
            type: 'category',
            link: '',
            permission: ''
        },
        {
            key: CampaignTriggerType.LANDING,
            type: 'landing',
            link: 'landingPageCampaignReadMoreLink',
            permission: FeaturePermissionName.MERCHANDISING_LANDING_PAGE
        },
        {
            key: CampaignTriggerType.LOCATION,
            type: 'location',
            link: '',
            permission: FeaturePermissionName.GEOGRAPHIC_MERCHANDISING
        },
        {
            key: CampaignTriggerType.TAG,
            type: 'segment',
            link: '',
            permission: FeaturePermissionName.SEGMENT_MERCHANDISING
        }
    ];
