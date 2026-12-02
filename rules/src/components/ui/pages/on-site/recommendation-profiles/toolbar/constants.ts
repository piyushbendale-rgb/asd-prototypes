import { PersonalizationEditorSettingsTypes } from '@/enums/personalization-editor-navigation-types';

export const toolbarTabs = [
    {
        name: PersonalizationEditorSettingsTypes.DETAILS,
        icon: 'SpaceDashboardOutlined',
        displayName: 'Details',
    },
    {
        name: PersonalizationEditorSettingsTypes.PRECISION,
        icon: 'AlbumOutlined',
        displayName: 'Precision',
    },
    {
        name: PersonalizationEditorSettingsTypes.BOOSTS,
        icon: 'UpvoteIcon',
        displayName: 'Boosts',
    },
    {
        name: PersonalizationEditorSettingsTypes.SORTS,
        icon: 'FilterListOutlined',
        displayName: 'Sorts',
    },
    {
        name: PersonalizationEditorSettingsTypes.FILTERS,
        icon: 'FilterAltOutlined',
        displayName: 'Filters',
    },
    {
        name: PersonalizationEditorSettingsTypes.PRESETS,
        icon: 'CustomTuneSearch',
        displayName: 'Presets',
    },
    {
        name: PersonalizationEditorSettingsTypes.PINS,
        icon: 'PushPinOutlined',
        displayName: 'Pins',
    },
    // {
    //     name: PersonalizationEditorSettingsTypes.BANNERS,
    //     icon: 'FlagOutlined',
    //     displayName: 'Banners',
    // },
];
