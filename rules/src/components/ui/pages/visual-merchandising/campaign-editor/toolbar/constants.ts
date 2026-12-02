import { CampaignEditorSettingsTypes } from '@/enums/campaign-editor-navigation-types';

export const CampaignEditorSettings = [
    {
        name: CampaignEditorSettingsTypes.CAMPAIGN,
        icon: 'Subtitles',
    },
    {
        name: CampaignEditorSettingsTypes.CONTEXT,
        icon: 'MyLocation',
    },
    {
        name: CampaignEditorSettingsTypes.EXPERIMENTS,
        icon: 'ScienceOutlined',
    },
    {
        name: CampaignEditorSettingsTypes.PERSONALIZATION,
        icon: 'PersonalizationCampaign',
    },
    {
        name: CampaignEditorSettingsTypes.PRODUCTS,
        icon: 'ShoppingBagOutlined',
    },
    {
        name: CampaignEditorSettingsTypes.PINS,
        icon: 'PushPinOutlined',
    },
    {
        name: CampaignEditorSettingsTypes.BOOSTS,
        icon: 'UpvoteIcon',
    },
    {
        name: CampaignEditorSettingsTypes.FILTERS,
        icon: 'FilterList',
    },
    {
        name: CampaignEditorSettingsTypes.BANNERS,
        icon: 'FlagOutlined',
    },
    {
        name: CampaignEditorSettingsTypes.SLOTS,
        icon: 'MerchandisingSlots',
    },
];

export const MaxExperimentVariations = 5;
export const MaxActiveGlobalExperimentLimit = 5;
export const MaxSlotsCount = 5;
export const MaxSlotBoostsCount = 20;
export const MaxSlotsPositionAvailable = 100;
export const MaxSlotNameLabelCharLimit = 15;
