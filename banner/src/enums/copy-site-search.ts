export enum CopyWebsiteOption {
    // Search
    SYNONYMS = 'synonyms',
    QUERY_REPLACEMENTS = 'queryReplacements',
    IGNORE_TERMS = 'ignoreTerms',
    NLP_PRODUCT_DISCOVERY = 'nlpProductDiscovery',
    BACKGROUND_CONFIGURATIONS = 'backgroundConfigurations',
    SORTING = 'fieldSorts',
    REDIRECTS = 'redirects',
    EXACT_MATCHES = 'exactMatches',
    SPELL_CORRECTION_BLOCKLIST = 'spellCorrectionBlocklist',
    FILTERING = 'fields',
    SEARCH_EXTENDED_CONFIGURATIONS = 'searchConfigurations',
    SEARCH_SETTING = 'searchSettings',

    // Category Merchandising
    ALL_CAMPAIGNS = 'merchandisingCampaigns',
    BADGES = 'badges',

    // Personalization
    ON_SITE_RECOMMENDATION_PROFILES = 'onsiteRecommendationProfiles',
    OFF_SITE_RECOMMENDATION_PROFILES = 'offsiteRecommendationProfiles',
    PERSONALIZATION_RULES_SETTINGS = 'personalizationSettings',
    PERSONALIZATION_DATA = 'personalizationHistoricalData',
    SEARCH_AND_CATEGORY = 'personalizationSearchAndCategory',
    BUNDLE_RECOMMENDATION_PROFILES = 'bundleRecommendationProfiles',
    
    // Modifiers
    RECORD_MODIFIERS = 'recordModifiers',
    FIELD_MODIFIERS = 'fieldModifiers',
    CORE_MAPPINGS = 'coreMappings',
    DATA_SOURCES = 'dataSources',
    AUTOCOMPLETE_POPULAR_QUERIES = 'analyticsHistoricalData',

    // Website Configurations
    USERS = 'websiteUsers',
    INTERNAL_USER_IPS = 'internalUserIPs',
    BILLING_AND_SERVICE_PLANS = 'billingAndFeaturePermissions',

    // External Authorizations
    GOOGLE_ANALYTICS_CONNECTION = 'externalAuthGoogleAnalytics',
    KLAVIYO = 'externalAuthKlaviyo',
    YOTPO = 'externalAuthYotpo',
    DOT_DIGITAL = 'externalAuthDotDigital',
}
