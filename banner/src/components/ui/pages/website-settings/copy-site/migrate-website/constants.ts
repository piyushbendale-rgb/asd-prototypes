import { CopyWebsiteOption } from '@/enums/copy-site-search';

export const COPY_WEBSITE_SECTIONS = [
    {
        category: 'search',
        options: [
            CopyWebsiteOption.SYNONYMS,
            CopyWebsiteOption.QUERY_REPLACEMENTS,
            CopyWebsiteOption.IGNORE_TERMS,
            CopyWebsiteOption.NLP_PRODUCT_DISCOVERY,
            CopyWebsiteOption.BACKGROUND_CONFIGURATIONS,
            CopyWebsiteOption.SORTING,
            CopyWebsiteOption.REDIRECTS,
            CopyWebsiteOption.EXACT_MATCHES,
            CopyWebsiteOption.SPELL_CORRECTION_BLOCKLIST,
            CopyWebsiteOption.FILTERING,
            CopyWebsiteOption.SEARCH_EXTENDED_CONFIGURATIONS,
            CopyWebsiteOption.SEARCH_SETTING
        ],
    },
    {
        category: 'categoryMerchandising',
        options: [
            CopyWebsiteOption.BADGES
        ],
    },
    {
        category: 'personalization',
        options: [
            CopyWebsiteOption.ON_SITE_RECOMMENDATION_PROFILES,
            CopyWebsiteOption.OFF_SITE_RECOMMENDATION_PROFILES,
            CopyWebsiteOption.PERSONALIZATION_RULES_SETTINGS,
            CopyWebsiteOption.PERSONALIZATION_DATA,
            CopyWebsiteOption.SEARCH_AND_CATEGORY,
            CopyWebsiteOption.BUNDLE_RECOMMENDATION_PROFILES
        ],
    },
    {
        category: 'dataTransformations',
        options: [
            CopyWebsiteOption.RECORD_MODIFIERS,
            CopyWebsiteOption.FIELD_MODIFIERS,
            CopyWebsiteOption.CORE_MAPPINGS,
            CopyWebsiteOption.DATA_SOURCES,
            CopyWebsiteOption.AUTOCOMPLETE_POPULAR_QUERIES
        ],
    },
    {
        category: 'websiteConfigurations',
        options: [
            CopyWebsiteOption.INTERNAL_USER_IPS,
            CopyWebsiteOption.BILLING_AND_SERVICE_PLANS
        ],
    },
    {
        category: 'externalAuthorizations',
        options: [
            CopyWebsiteOption.GOOGLE_ANALYTICS_CONNECTION,
            CopyWebsiteOption.KLAVIYO,
            CopyWebsiteOption.YOTPO,
            CopyWebsiteOption.DOT_DIGITAL,
        ],
    },
];

export const MANDATORY_COPY_OPTIONS: CopyWebsiteOption[] = [
    CopyWebsiteOption.FILTERING,
    CopyWebsiteOption.SORTING,
    CopyWebsiteOption.SEARCH_EXTENDED_CONFIGURATIONS,
    CopyWebsiteOption.BILLING_AND_SERVICE_PLANS,
    CopyWebsiteOption.CORE_MAPPINGS,
    CopyWebsiteOption.DATA_SOURCES
];
