import { FeatureFlagName } from '@/enums/feature-flag-name';
import FeaturePermissionName from '@/enums/feature-permission-name';

export type FeaturePermissionSectionItem = {
    name: FeaturePermissionName;
    label: string;
    description: string;
    link: string;
    isNestedItem?: boolean;
    featureFlag?: string,
    defaultFeatureFlagValue?: boolean
};

type FeaturePermissionSection = {
    name: string;
    items: FeaturePermissionSectionItem[];
    featureFlag?: string;
    defaultFeatureFlagValue?: boolean
};

export type FeaturePermissions = {
    search: FeaturePermissionSection;
    merchandising: FeaturePermissionSection;
    personalizationAndRecommendations: FeaturePermissionSection;
    [key: string]: FeaturePermissionSection;
};

export const staticFeaturePermissions: FeaturePermissions = {
    search: {
        name: 'searchSectionLabel',
        items: [
            {
                name: FeaturePermissionName.NLP_SUMMARIZATION_ENABLED,
                label: 'searchItem1Label',
                description: 'searchItem1Description',
                link: '',
            },
            {
                name: FeaturePermissionName.CONVERSATIONAL_SEARCH_ENABLED,
                label: 'conversationalSearchLabel',
                description: 'conversationalSearchDescription',
                link: '',
                featureFlag: FeatureFlagName.ENABLE_CONVERSATIONAL_SEARCH,
                defaultFeatureFlagValue: false
            },
            {
                name: FeaturePermissionName.HYBRID_SEARCH_ENABLED,
                label: 'hybridSearchLabel',
                description: 'hybridSearchDescription',
                link: '',
                featureFlag: FeatureFlagName.ENABLE_HYBRID_SEARCH,
                defaultFeatureFlagValue: false
            }
        ]
    },
    merchandising: {
        name: 'merchandisingSectionLabel',
        items: [
            {
                name: FeaturePermissionName.MERCHANDISING_AB_TESTING,
                label: 'merchandisingItem1Label',
                description: 'merchandisingItem1Description',
                link: 'merchandisingItem1Link'
            },
            {
                name: FeaturePermissionName.GEOGRAPHIC_MERCHANDISING,
                label: 'merchandisingItem3Label',
                description: 'merchandisingItem3Description',
                link: 'merchandisingItem3Link'
            },
            {
                name: FeaturePermissionName.MERCHANDISING_INLINE_CONTENT,
                label: 'merchandisingItem4Label',
                description: 'merchandisingItem4Description',
                link: 'merchandisingItem4Link'
            },
            {
                name: FeaturePermissionName.MERCHANDISING_LANDING_PAGE,
                label: 'merchandisingItem5Label',
                description: 'merchandisingItem5Description',
                link: 'merchandisingItem5Link'
            },
            {
                name: FeaturePermissionName.SEGMENT_MERCHANDISING,
                label: 'merchandisingItem6Label',
                description: 'merchandisingItem6Description',
                link: 'merchandisingItem6Link'
            },
            {
                name: FeaturePermissionName.CUSTOMER_CONFIGURED_BADGES,
                label: 'merchandisingItem7Label',
                description: 'merchandisingItem7Description',
                link: 'merchandisingItem7Link'
            },
            {
                name: FeaturePermissionName.SLOTTED_MERCHANDISING,
                label: 'merchandisingItem8Label',
                description: 'merchandisingItem8Description',
                link: 'merchandisingItem8Link'
            }
        ]
    },
    personalizationAndRecommendations: {
        name: 'personalizationAndRecommendationsSectionLabel',
        items: [
            {
                name: FeaturePermissionName.PERSONALIZATION_GENERATOR,
                label: 'personalizationAndRecommendationsItem1Label',
                description: 'personalizationAndRecommendationsItem1Description',
                link: 'personalizationAndRecommendationsItem1Link',
            },
            {
                name: FeaturePermissionName.BUNDLE_RECOMMENDATIONS,
                label: 'personalizationAndRecommendationsItem2Label',
                description: 'personalizationAndRecommendationsItem2Description',
                link: 'personalizationAndRecommendationsItem2Link',
                isNestedItem: true
            },
            {
                name: FeaturePermissionName.EMAIL_RECOMMENDATIONS,
                label: 'personalizationAndRecommendationsItem3Label',
                description: 'personalizationAndRecommendationsItem3Description',
                link: 'personalizationAndRecommendationsItem3Link',
                isNestedItem: true
            },
            {
                name: FeaturePermissionName.PERSONALIZED_RECOMMENDATIONS,
                label: 'personalizationAndRecommendationsItem4Label',
                description: 'personalizationAndRecommendationsItem4Description',
                link: 'personalizationAndRecommendationsItem4Link',
                isNestedItem: true
            },
            {
                name: FeaturePermissionName.PERSONALIZED_SEARCH,
                label: 'personalizationAndRecommendationsItem5Label',
                description: 'personalizationAndRecommendationsItem5Description',
                link: 'personalizationAndRecommendationsItem5Link',
                isNestedItem: true
            },
            {
                name: FeaturePermissionName.PERSONALIZED_SEGMENTS,
                label: 'personalizationAndRecommendationsItem7Label',
                description: 'personalizationAndRecommendationsItem7Description',
                link: 'personalizationAndRecommendationsItem7Link',
                isNestedItem: true
            },
            {
                name: FeaturePermissionName.SHOPPER_ACTIVITY_TRACKING,
                label: 'personalizationAndRecommendationsItem6Label',
                description: 'personalizationAndRecommendationsItem6Description',
                link: 'personalizationAndRecommendationsItem6Link',
                isNestedItem: true,
            },
            {
                name: FeaturePermissionName.PERSONALIZATION_SHOPIFY_DATA_ACCESS,
                label: 'engineeringZoneItem2Label',
                description: 'engineeringZoneItem2Description',
                link: 'engineeringZoneItem2Link'
            },
        ]
    },
};
