import { NLP } from '@/store/translations/translation-types/nlp';
import { CSV } from '@/store/translations/translation-types/csv';
import { XML } from '@/store/translations/translation-types/xml';
import { Form } from '@/store/translations/translation-types/form';
import { JSON } from '@/store/translations/translation-types/json';
import { Asklo } from '@/store/translations/translation-types/asklo';
import { Yotpo } from '@/store/translations/translation-types/yotpo';
import { SignIn } from '@/store/translations/translation-types/sign-in';
import { Sorting } from '@/store/translations/translation-types/sorting';
import { Shopify } from '@/store/translations/translation-types/shopify';
import { Klaviyo } from '@/store/translations/translation-types/klaviyo';
import { DevNote } from '@/store/translations/translation-types/dev-note';
import { Synonyms } from '@/store/translations/translation-types/synonyms';
import { Campaign } from '@/store/translations/translation-types/campaign';
import { Clusters } from '@/store/translations/translation-types/clusters';
import { DataSync } from '@/store/translations/translation-types/data-sync';
import { CopySite } from '@/store/translations/translation-types/copy-site';
import { Redirects } from '@/store/translations/translation-types/redirects';
import { Filtering } from '@/store/translations/translation-types/filtering';
import { Dashboard } from '@/store/translations/translation-types/dashboard';
import { Attentive } from '@/store/translations/translation-types/attentive';
import { TimeZones } from '@/store/translations/translation-types/time-zones';
import { HardSorts } from '@/store/translations/translation-types/hard-sorts';
import { MyAccount } from '@/store/translations/translation-types/my-account';
import { Navigation } from '@/store/translations/translation-types/navigation';
import { ExactMatch } from '@/store/translations/translation-types/exact-match';
import { DotDigital } from '@/store/translations/translation-types/dot-digital';
import { Application } from '@/store/translations/translation-types/application';
import { DataSources } from '@/store/translations/translation-types/data-sources';
import { IgnoreTerms } from '@/store/translations/translation-types/ignore-terms';
import { BigCommerce } from '@/store/translations/translation-types/big-commerce';
import { InternalIPs } from '@/store/translations/translation-types/internal-ips';
import { FieldFilter } from '@/store/translations/translation-types/field-filters';
import { WebsiteInfo } from '@/store/translations/translation-types//website-info';
import { SearchReport } from '@/store/translations/translation-types/search-report';
import { CoreMappings } from '@/store/translations/translation-types/core-mappings';
import { GoogleVerify } from '@/store/translations/translation-types/google-verify';
import { HybridSearch } from '@/store/translations/translation-types/hybrid-search';
import { AutoComplete } from '@/store/translations/translation-types/auto-complete';
import { Miscellaneous } from '@/store/translations/translation-types/miscellaneous';
import { CurrencyCodes } from '@/store/translations/translation-types/currency-codes';
import { ReportingAuth } from '@/store/translations/translation-types/reporting-auth';
import { AdobeCommerce } from '@/store/translations/translation-types/adobe-commerce';
import { TopNavigation } from '@/store/translations/translation-types/top-navigation';
import { SearchPreview } from '@/store/translations/translation-types/search-preview';
import { FieldSettings } from '@/store/translations/translation-types/field-settings';
import { SignupConfirm } from '@/store/translations/translation-types/signup-confirm';
import { FiltersReport } from '@/store/translations/translation-types/filters-report';
import { ProductFilter } from '@/store/translations/translation-types/product-filters';
import { Implementation } from '@/store/translations/translation-types/implementation';
import { ChangePassword } from '@/store/translations/translation-types/change-password';
import { ForgotPassword } from '@/store/translations/translation-types/forgot-password';
import { CampaignEditor } from '@/store/translations/translation-types/campaign-editor';
import { CampaignCreate } from '@/store/translations/translation-types/campaign-create';
import { ManageFeatures } from '@/store/translations/translation-types/manage-features';
import { SearchSettings } from '@/store/translations/translation-types/search-settings';
import { CategoryReport } from '@/store/translations/translation-types/category-report';
import { UserManagement } from '@/store/translations/translation-types/user-management';
import { BundleProfiles } from '@/store/translations/translation-types//bundle-profiles';
import { CampaignsReport } from '@/store/translations/translation-types/campaigns-report';
import { WebsiteSelector } from '@/store/translations/translation-types/website-selector';
import { WebsiteFeatures } from '@/store/translations/translation-types/website-features';
import { SiteInformation } from '@/store/translations/translation-types/site-information';
import { AdvancedSettings } from '@/store/translations/translation-types/advanced-settings';
import { SupplementalFeed } from '@/store/translations/translation-types//supplemental-feed';
import { QueryReplacements } from '@/store/translations/translation-types/query-replacements';
import { ExperimentsReport } from '@/store/translations/translation-types/experiments-report';
import { SearchAndCategory } from '@/store/translations/translation-types/search-and-category';
import { ZeroResultsReport } from '@/store/translations/translation-types/zero-results-report';
import { RecommendationProfiles } from '@/store/translations/translation-types/personalization';
import { DataTransformation } from '@/store/translations/translation-types/data-transformations';
import { AutoCompleteReport } from '@/store/translations/translation-types/auto-complete-report';
import { GoogleVerifyFailed } from '@/store/translations/translation-types/google-verify-failed';
import { HybridSearchReport } from '@/store/translations/translation-types/hybrid-search-report';
import { SpotLightNavigation } from '@/store/translations/translation-types/spot-light-navigation';
import { ConversationalSearch } from '@/store/translations/translation-types/conversational-search';
import { SpellCorrectionReport } from '@/store/translations/translation-types/spell-correction-report';
import { ProductInsightsReport } from '@/store/translations/translation-types/product-insights-report';
import { ExternalAuthorizations } from '@/store/translations/translation-types/external-authoriztions';
import { HybridSearchLiftReport } from '@/store/translations/translation-types/hybrid-search-lift-report';
import { BackgroundConfigurations } from '@/store/translations/translation-types/background-configurations';
import { BeaconDataQualityReport } from '@/store/translations/translation-types/beacon-data-quality-report';
import { SpellCorrectionBlocklist } from '@/store/translations/translation-types/spell-correction-blocklist';
import { SmsRecommendationsReport } from '@/store/translations/translation-types/sms-recommendations-report';
import { EmailRecommendationsReport } from '@/store/translations/translation-types/email-recommendations-report';
import { BundleRecommendationsReport } from '@/store/translations/translation-types/bundle-recommendations-report';
import { ProductRecommendationsReport } from '@/store/translations/translation-types/product-recommendations-report';
import { GoogleAnalyticsConfigurations } from '@/store/translations/translation-types/google-analytics-configurations';
import { ConversationalAssistantReport } from '@/store/translations/translation-types/conversational-assistant-report';
import { GoogleAnalyticsInsightsReport } from '@/store/translations/translation-types/google-analytics-insights-report';
import { BeaconDataQualityCustomerReport } from '@/store/translations/translation-types/beacon-data-quality-customer-report';
import { CategoryProductPerformanceReport } from '@/store/translations/translation-types/category-product-performance-report';
import { CampaignProductPerformanceReport } from '@/store/translations/translation-types/campaign-product-performance-report';

export type Translations = {
    /*Navigation*/
    navigation: Navigation;
    topNavigation: TopNavigation;
    websiteSelector: WebsiteSelector
    websiteFeatures: WebsiteFeatures;
    /*Dashboard*/
    dashboard: Dashboard;
    signIn: SignIn;
    changePassword: ChangePassword;
    signupConfirm: SignupConfirm;
    forgotPassword: ForgotPassword;
    myAccount: MyAccount;
    /*Analytics*/
    searchReport: SearchReport;
    reportingAuth: ReportingAuth;
    filtersReport: FiltersReport;
    zeroResultsReport: ZeroResultsReport;
    experimentsReport: ExperimentsReport;
    beaconDataQualityReport: BeaconDataQualityReport;
    beaconDataQualityCustomerReport: BeaconDataQualityCustomerReport;
    productRecommendationsReport: ProductRecommendationsReport;
    emailRecommendationsReport: EmailRecommendationsReport;
    smsRecommendationsReport: SmsRecommendationsReport;
    googleAnalyticsInsightsReport: GoogleAnalyticsInsightsReport;
    spellCorrectionReport: SpellCorrectionReport;
    productInsightsReport: ProductInsightsReport;
    categoryReport: CategoryReport;
    categoryProductPerformanceReport: CategoryProductPerformanceReport;
    autoCompleteReport: AutoCompleteReport;
    campaignsReport: CampaignsReport;
    campaignProductPerformanceReport: CampaignProductPerformanceReport;
    conversationalAssistantReport: ConversationalAssistantReport;
    bundleRecommendationsReport: BundleRecommendationsReport;
    hybridSearchReport: HybridSearchReport;
    hybridSearchLiftReport: HybridSearchLiftReport;
    /*Personalization*/
    RecommendationProfiles: RecommendationProfiles;
    BundleProfiles: BundleProfiles;
    searchAndCategory: SearchAndCategory;
    /*Merchandising*/
    campaign: Campaign;
    campaignCreate: CampaignCreate;
    campaignEditor: CampaignEditor;
    /*Site Customizations*/
    conversationalSearch: ConversationalSearch;
    hybridSearch: HybridSearch;
    synonyms: Synonyms;
    redirects: Redirects;
    queryReplacements: QueryReplacements;
    exactMatch: ExactMatch;
    ignoreTerms: IgnoreTerms;
    spellCorrectionBlocklist: SpellCorrectionBlocklist;
    nlp: NLP;
    advancedSettings: AdvancedSettings;
    backgroundConfigurations: BackgroundConfigurations;
    hardSorts: HardSorts;
    filtering: Filtering;
    sorting: Sorting;
    autoComplete: AutoComplete;
    /*Search Preview*/
    searchPreview: SearchPreview;
    /*Data Configurations*/
    dataSources: DataSources;
    externalAuthorizations: ExternalAuthorizations;
    googleAnalyticsConfigurations: GoogleAnalyticsConfigurations;
    yotpo: Yotpo;
    klaviyo: Klaviyo;
    dotDigital: DotDigital;
    /*Data Management*/
    supplementalFeed: SupplementalFeed;
    fieldSettings: FieldSettings;
    dataTransformations: DataTransformation;
    fieldFilters: FieldFilter;
    productFilters: ProductFilter;
    coreMappings: CoreMappings;
    /* Data Connectors */
    shopify: Shopify;
    bigCommerce: BigCommerce;
    adobeCommerce: AdobeCommerce;
    attentive: Attentive;
    /*Admin Settings*/
    manageFeatures: ManageFeatures;
    siteInformation: SiteInformation;
    userManagement: UserManagement;
    internalIPs: InternalIPs;
    websiteInfo: WebsiteInfo;
    devNote: DevNote;
    clusters: Clusters;
    implementation: Implementation
    copySite: CopySite
    /* Indexing */
    dataSync: DataSync;
    csv: CSV;
    xml: XML;
    json: JSON,
    /*Common*/
    form: Form;
    application: Application;
    timeZones: TimeZones;
    miscellaneous: Miscellaneous;
    searchSettings: SearchSettings;
    serverErrors: { [key: string]: string };
    spotLightNavigation: SpotLightNavigation;
    currencyCodes: CurrencyCodes;
    googleVerify: GoogleVerify;
    googleVerifyFailed: GoogleVerifyFailed;
    [key: string]: { [translations: string]: any };
    /*Third Party*/
    asklo: Asklo
}
