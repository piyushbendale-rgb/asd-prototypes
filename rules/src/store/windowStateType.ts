import { Website } from '@/models/Websites';
import { Campaign } from '@/models/Campaign';
import { ProductRuleBuckets } from '@/models/PersonalizationSettings';
import { BrandLookupResult } from '@/models/PersonalizationBrandLookup';
import { CopyCampaignJobSummary } from '@/models/CopyCampaignJobSummary';
import { ExclusionStatRows } from '@/models/PersonalizationSettingsStats';
import { PersonalizationCategories } from '@/models/PersonalizationCategories';
import { PersonalizationProductLookup } from '@/models/PersonalizationProductLookup';
import { GetSearchSpringWebsiteListResponseSchema } from '@/dto/get-search-spring-website';
import { Product, SearchProducts, ProductSearchResultList } from '@/models/SearchProducts';
import { RecommendationProductType as SiteRecommendationProductType } from '@/models/SiteRecommendationProfiles';
import { RecommendationProductType as BundleRecommendationProductType } from '@/models/BundleRecommendationProfiles';
import { RecommendationProductType as EmailRecommendationProductType } from '@/models/EmailRecommendationProfiles';

// Define all your keys and types here
type WindowStateType = {
    'websitesMapBySiteId': { [key: string]: Pick<Website, 'id' | 'siteId' | 'domainName' | 'name' | 'enabled'> },
    'campaign-searchProductDetailsMap': { [productId: string]: Product },
    'campaign-searchProductList': SearchProducts | null,
    'campaign-previewProductList': SearchProducts | null,
    'campaign-findProductList': SearchProducts | null,
    'campaign-productFacets': SearchProducts['facets'] | null,
    'campaign-bulkImportProductList': Product[],
    'campaign-exampleProductList': SearchProducts | null,
    'campaign-addedProductIdsToSlotIndexMap': { [productUid: string]: number },
    'campaign-addedProducts': string[],
    'campaign-boostMatchesMap': Record<string, Set<string>>,
    'personalizationProductSearch': {
        default: ProductSearchResultList | null;
        searched: ProductSearchResultList | null;
    },
    'personalizationCategories': PersonalizationCategories[],
    'personalizationBrandLookupResults': BrandLookupResult[],
    'personalizationProductLookupResults': Record<string, PersonalizationProductLookup>,
    'personalizationSimilarRuleBuckets': ProductRuleBuckets,
    'personalizationCrossSellRuleBuckets': ProductRuleBuckets,
    'personalizationExcludedStatRows': ExclusionStatRows,
    'personalizationInactiveStatRows': ExclusionStatRows,
    'campaignsMap': { [id: number]: Campaign };
    'copyCampaignJobSummaryDetails': CopyCampaignJobSummary[];
    'copySiteSSWebsiteList': GetSearchSpringWebsiteListResponseSchema[],
    'selectedSlotRange': { start: number; end: number } | null;

    'campaignEditorExitDialogOpen': boolean;

    // Site Recommendation Profiles related state
    'siteRecommendationsRecommendedProducts': SiteRecommendationProductType[] | null;
    'siteRecommendationsSearchProducts': SearchProducts | null;
    'siteRecommendationsFindProducts': SearchProducts | null;
    'siteRecommendationsPinProducts': { [productUid: string]: SiteRecommendationProductType };
    'siteRecommendationsBlockedItems': { [productUid: string]: { id: string; label: string } };
    'siteRecommendationsBlockedItemsSearch': SearchProducts | null;

    // Bundle Recommendation Profiles related state
    'bundleRecommendationsRecommendedProducts': BundleRecommendationProductType[] | null;
    'bundleRecommendationsSearchProducts': SearchProducts | null;
    'bundleRecommendationsFindProducts': SearchProducts | null;
    'bundleRecommendationsPinProducts': { [productUid: string]: BundleRecommendationProductType };
    'bundleRecommendationsBlockedItems': { [productUid: string]: { id: string; label: string } };
    'bundleRecommendationsBlockedItemsSearch': SearchProducts | null;

    // Email Recommendation Profiles related state
    'emailRecommendationsRecommendedProducts': EmailRecommendationProductType[] | null;
    'emailRecommendationsSearchProducts': SearchProducts | null;
    'emailRecommendationsFindProducts': SearchProducts | null;
    'emailRecommendationsPinProducts': { [productUid: string]: EmailRecommendationProductType };
    'emailRecommendationsBlockedItems': { [productUid: string]: { id: string; label: string } };
    'emailRecommendationsBlockedItemsSearch': SearchProducts | null;

    // Search Preview
    'preview-boostMatchesMap': Record<string, Set<string>>,
    'preview-hardSortMatchesMap': Record<string, Set<string>>,
};

export default WindowStateType;
