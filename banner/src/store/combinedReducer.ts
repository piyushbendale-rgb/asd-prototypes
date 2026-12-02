// PROTOTYPE: modified from management-console@01ecf895d — registers the new banner and asset library slices (store/banners, store/assets).
import pageSlice from '@/store/page/slice';
import authSlice from '@/store/auth/slice';
import usersSlice from '@/store/users/slice';
import feedsSlice from '@/store/feeds/slice';
import fieldsSlice from '@/store/fields/slice';
import badgesSlice from '@/store/badges/slice';
import bannersSlice from '@/store/banners/slice';
import assetsSlice from '@/store/assets/slice';
import csvEtlSlice from '@/store/csv-etl/slice';
import xmlEtlSlice from '@/store//xml-etl/slice';
import secretsSlice from '@/store/secrets/slice';
import jsonEtlSlice from '@/store/json-etl/slice';
import synonymsSlice from '@/store/synonyms/slice';
import websitesSlice from '@/store/websites/slice';
import insightsSlice from '@/store/insights/slice';
import snackbarSlice from '@/store/snackbar/slice';
import { combineReducers } from '@reduxjs/toolkit';
import clustersSlice from '@/store/clusters/slice';
import devNotesSlice from '@/store/dev-notes/slice';
import userFlowSlice from '@/store/user-flow/slice';
import copySiteSlice from '@/store/copy-site/slice';
import redirectsSlice from '@/store/redirects/slice';
import campaignsSlice from '@/store/campaigns/slice';
import churnZeroSlice from '@/store/churn-zero/slice';
import appConfigSlice from '@/store/app-config/slice';
import shopifyEtlSlice from '@/store/shopify-etl/slice';
import fieldSortsSlice from '@/store/field-sorts/slice';
import boostAdminSlice from '@/store/boost-admin/slice';
import experimentsSlice from '@/store/experiments/slice';
import ignoreTermsSlice from '@/store/ignore-terms/slice';
import exactMatchesSlice from '@/store/exact-match/slice';
import servicePlanSlice from '@/store/service-plan/slice';
import internalIPsSlice from '@/store/internal-ips/slice';
import translationsSlice from '@/store/translations/slice';
import authExternalSlice from '@/store/auth-external/slice';
import fieldFiltersSlice from '@/store/field-filters/slice';
import hybridSearchSlice from '@/store/hybrid-search/slice';
import notificationsSlice from '@/store/notifications/slice';
import searchPreviewSlice from '@/store/search-preview/slice';
import productFiltersSlice from '@/store/product-filters/slice';
import campaignEditorSlice from '@/store/campaign-editor/slice';
import searchSettingsSlice from '@/store/search-settings/slice';
import extractorSizesSlice from '@/store/extractor-sizes/slice';
import bigCommerceEtlSlice from '@/store/big-commerce-etl/slice';
import campaignFoldersSlice from '@/store/campaign-folders/slice';
import reportingConfigSlice from '@/store/reporting-config/slice';
import dataSyncEtlInfoSlice from '@/store/data-sync-etl-info/slice';
import advancedSettingsSlice from '@/store/advanced-settings/slice';
import transformerSizesSlice from '@/store/transformer-sizes/slice';
import feedDeltaOptionsSlice from '@/store/feed-delta-options/slice';
import adobeCommerceEtlSlice from '@/store/adobe-commerce-etl/slice';
import backgroundFiltersSlice from '@/store/background-filter/slice';
import queryReplacementsSlice from '@/store/query-replacement/slice';
import migratedResourcesSlice from '@/store/migrated-resources/slice';
import productListSlice from '@/store/campaign-search-products/slice';
import excludedTermsSlice from '@/store/auto-complete-blocklist/slice';
import featurePermissionsSlice from '@/store/feature-permissions/slice';
import storeConfigurationsSlice from '@/store/store-configuration/slice';
import semanticCoreFieldsSlice from '@/store/semantic-core-fields/slice';
import conversationalSearchSlice from '@/store/conversational-search/slice';
import personalizedSegmentsSlice from '@/store/personalized-segments/slice';
import searchConfigurationsSlice from '@/store/search-configurations/slice';
import displayFieldSettingsSlice from '@/store/display-field-settings/slice';
import customPopularSearchesSlice from '@/store/auto-complete-curations/slice';
import externalAuthorizationSlice from '@/store/external-authorizations/slice';
import brandRulesSlice from '@/store/personalization-settings-brand-rules/slice';
import boostRulesSlice from '@/store/personalization-settings-boost-rules/slice';
import HVMFieldConfigurationsSlice from '@/store/hvm-field-configurations/slice';
import spellCorrectionBlocklistSlice from '@/store/spell-correction-blocklist/slice';
import siteRecommendationEditorSlice from '@/store/site-recommendation-editor/slice';
import systemStatusSlice from '@/store/personalization-settings-system-status/slice';
import categoryRulesSlice from '@/store/personalization-settings-category-rules/slice';
import personalizationCoreFieldsSlice from '@/store/personalization-core-fields/slice';
import emailRecommendationEditorSlice from '@/store/email-recommendation-editor/slice';
import googleAnalyticsSettingsV2Slice from '@/store/google-analytics-settings-v2/slice';
import siteRecommendationProductsSlice from '@/store/site-recommendation-products/slice';
import siteRecommendationProfilesSlice from '@/store/site-recommendation-profiles/slice';
import bundleRecommendationEditorSlice from '@/store/bundle-recommendation-editor/slice';
import excludedRulesSlice from '@/store/personalization-settings-global-exclusions/slice';
import emailRecommendationProfilesSlice from '@/store/email-recommendation-profiles/slice';
import emailRecommendationProductsSlice from '@/store/email-recommendation-products/slice';
import categorySettingsSlice from '@/store/personalization-settings-category-settings/slice';
import bundleRecommendationProfilesSlice from '@/store/bundle-recommendation-profiles/slice';
import bundleRecommendationProductsSlice from '@/store/bundle-recommendation-products/slice';
import generatorSettingsSlice from '@/store/personalization-settings-generator-settings/slice';
import contextualGroupingsSlice from '@/store/personalization-settings-contextual-groupings/slice';
import personalizationRulesSettingsSystemStatusSlice from '@/store/personalization-settings/slice';
import similarProductRulesSlice from '@/store/personalization-settings-similar-product-rules/slice';
import crossSellProductRulesSlice from '@/store/personalization-settings-cross-sell-product-rules/slice';
import personalizationSettingsProductListSlice from '@/store/personalization-settings-product-list/slice';

const combinedReducer = combineReducers({
    [translationsSlice.name]: translationsSlice.reducer,
    [pageSlice.name]: pageSlice.reducer,
    [snackbarSlice.name]: snackbarSlice.reducer,
    [usersSlice.name]: usersSlice.reducer,
    [internalIPsSlice.name]: internalIPsSlice.reducer,
    [backgroundFiltersSlice.name]: backgroundFiltersSlice.reducer,
    [fieldsSlice.name]: fieldsSlice.reducer,
    [queryReplacementsSlice.name]: queryReplacementsSlice.reducer,
    [exactMatchesSlice.name]: exactMatchesSlice.reducer,
    [ignoreTermsSlice.name]: ignoreTermsSlice.reducer,
    [spellCorrectionBlocklistSlice.name]: spellCorrectionBlocklistSlice.reducer,
    [conversationalSearchSlice.name]: conversationalSearchSlice.reducer,
    [advancedSettingsSlice.name]: advancedSettingsSlice.reducer,
    [hybridSearchSlice.name]: hybridSearchSlice.reducer,
    [synonymsSlice.name]: synonymsSlice.reducer,
    [displayFieldSettingsSlice.name]: displayFieldSettingsSlice.reducer,
    [fieldSortsSlice.name]: fieldSortsSlice.reducer,
    [searchSettingsSlice.name]: searchSettingsSlice.reducer,
    [appConfigSlice.name]: appConfigSlice.reducer,
    [redirectsSlice.name]: redirectsSlice.reducer,
    [websitesSlice.name]: websitesSlice.reducer,
    [extractorSizesSlice.name]: extractorSizesSlice.reducer,
    [transformerSizesSlice.name]: transformerSizesSlice.reducer,
    [feedsSlice.name]: feedsSlice.reducer,
    [feedDeltaOptionsSlice.name]: feedDeltaOptionsSlice.reducer,
    [campaignFoldersSlice.name]: campaignFoldersSlice.reducer,
    [campaignsSlice.name]: campaignsSlice.reducer,
    [featurePermissionsSlice.name]: featurePermissionsSlice.reducer,
    [campaignEditorSlice.name]: campaignEditorSlice.reducer,
    [insightsSlice.name]: insightsSlice.reducer,
    [experimentsSlice.name]: experimentsSlice.reducer,
    [searchConfigurationsSlice.name]: searchConfigurationsSlice.reducer,
    [productListSlice.name]: productListSlice.reducer,
    [searchPreviewSlice.name]: searchPreviewSlice.reducer,
    [reportingConfigSlice.name]: reportingConfigSlice.reducer,
    [badgesSlice.name]: badgesSlice.reducer,
    [bannersSlice.name]: bannersSlice.reducer,
    [assetsSlice.name]: assetsSlice.reducer,
    [authExternalSlice.name]: authExternalSlice.reducer,
    [emailRecommendationProfilesSlice.name]: emailRecommendationProfilesSlice.reducer,
    [personalizedSegmentsSlice.name]: personalizedSegmentsSlice.reducer,
    [HVMFieldConfigurationsSlice.name]: HVMFieldConfigurationsSlice.reducer,
    [fieldFiltersSlice.name]: fieldFiltersSlice.reducer,
    [productFiltersSlice.name]: productFiltersSlice.reducer,
    [personalizationCoreFieldsSlice.name]: personalizationCoreFieldsSlice.reducer,
    [semanticCoreFieldsSlice.name]: semanticCoreFieldsSlice.reducer,
    [devNotesSlice.name]: devNotesSlice.reducer,
    [googleAnalyticsSettingsV2Slice.name]: googleAnalyticsSettingsV2Slice.reducer,
    [clustersSlice.name]: clustersSlice.reducer,
    [copySiteSlice.name]: copySiteSlice.reducer,
    [shopifyEtlSlice.name]: shopifyEtlSlice.reducer,
    [bigCommerceEtlSlice.name]: bigCommerceEtlSlice.reducer,
    [csvEtlSlice.name]: csvEtlSlice.reducer,
    [jsonEtlSlice.name]: jsonEtlSlice.reducer,
    [xmlEtlSlice.name]: xmlEtlSlice.reducer,
    [personalizationRulesSettingsSystemStatusSlice.name]: personalizationRulesSettingsSystemStatusSlice.reducer,
    [systemStatusSlice.name]: systemStatusSlice.reducer,
    [personalizationSettingsProductListSlice.name]: personalizationSettingsProductListSlice.reducer,
    [externalAuthorizationSlice.name]: externalAuthorizationSlice.reducer,
    [boostAdminSlice.name]: boostAdminSlice.reducer,
    [servicePlanSlice.name]: servicePlanSlice.reducer,
    [authSlice.name]: authSlice.reducer,
    [siteRecommendationProfilesSlice.name]: siteRecommendationProfilesSlice.reducer,
    [bundleRecommendationProfilesSlice.name]: bundleRecommendationProfilesSlice.reducer,
    [storeConfigurationsSlice.name]: storeConfigurationsSlice.reducer,
    [dataSyncEtlInfoSlice.name]: dataSyncEtlInfoSlice.reducer,
    [userFlowSlice.name]: userFlowSlice.reducer,
    [churnZeroSlice.name]: churnZeroSlice.reducer,
    [adobeCommerceEtlSlice.name]: adobeCommerceEtlSlice.reducer,
    [customPopularSearchesSlice.name]: customPopularSearchesSlice.reducer,
    [excludedTermsSlice.name]: excludedTermsSlice.reducer,
    [siteRecommendationEditorSlice.name]: siteRecommendationEditorSlice.reducer,
    [siteRecommendationProductsSlice.name]: siteRecommendationProductsSlice.reducer,
    [bundleRecommendationEditorSlice.name]: bundleRecommendationEditorSlice.reducer,
    [bundleRecommendationProductsSlice.name]: bundleRecommendationProductsSlice.reducer,
    [notificationsSlice.name]: notificationsSlice.reducer,
    [secretsSlice.name]: secretsSlice.reducer,
    [emailRecommendationEditorSlice.name]: emailRecommendationEditorSlice.reducer,
    [emailRecommendationProductsSlice.name]: emailRecommendationProductsSlice.reducer,
    [boostRulesSlice.name]: boostRulesSlice.reducer,
    [contextualGroupingsSlice.name]: contextualGroupingsSlice.reducer,
    [excludedRulesSlice.name]: excludedRulesSlice.reducer,
    [brandRulesSlice.name]: brandRulesSlice.reducer,
    [categoryRulesSlice.name]: categoryRulesSlice.reducer,
    [crossSellProductRulesSlice.name]: crossSellProductRulesSlice.reducer,
    [similarProductRulesSlice.name]: similarProductRulesSlice.reducer,
    [generatorSettingsSlice.name]: generatorSettingsSlice.reducer,
    [categorySettingsSlice.name]: categorySettingsSlice.reducer,
    [migratedResourcesSlice.name]: migratedResourcesSlice.reducer
});

export default combinedReducer;
