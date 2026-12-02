import { del, get, post } from '@/services/api/http';
import { AxiosResponse } from '@/services/api/http/types';
import { AttentiveCSVStatus } from '@/models/AttentiveCSVStatus';
import { BrandLookupResult } from '@/models/PersonalizationBrandLookup';
import { PersonalizationCategories } from '@/models/PersonalizationCategories';
import { PersonalizationProductLookup } from '@/models/PersonalizationProductLookup';
import { PersonalizationProductDetails } from '@/models/PersonalizationProductDetails';
import { ExclusionStatsResponse, OverallStat } from '@/models/PersonalizationSettingsStats';
import { PersonalizedSegmentStatsResponse, SegmentStats } from '@/models/PersonalizedSegmentStats';
import { SalesExtractionStatusResponse, SystemStatusResponse } from '@/models/PersonalizationSettingsStatus';
import { SiteRecommendationTemplate, SiteRecommendationTemplateParameter } from '@/models/SiteRecommendationTemplate';
import { IntegrationHtmlRequestType, MarketingAutomationProvider, PreviewHtmlRequestType, ProductCardTag } from '@/models/EmailRecommendationProfiles';

export const getMarketingAutomationProviders = async (): Promise<AxiosResponse<MarketingAutomationProvider[]>> => {
    const url = `${process.env.NEXT_PUBLIC_BOOST_CONFIG_ADMIN_API}marketing-automation/providers`;
    return get(url, undefined, undefined, { skipIncludeCredentials: true });
};

export const getProductDetails = async (siteId: string, productId: string,): Promise<AxiosResponse<PersonalizationProductDetails>> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_BOOST_CONFIG_ADMIN_API}sites/${siteId}?productId=${productId}`;
        const response = await get(url, undefined, undefined, { skipIncludeCredentials: true });
        return response;
    } catch (error) {
        throw error;
    }
};

export const getProductCardTags = async (siteId: string,): Promise<AxiosResponse<ProductCardTag[]>> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_BOOST_CONFIG_ADMIN_API}marketing-automation/${siteId}/templates`;
        const response = await get(url, undefined, undefined, { skipIncludeCredentials: true });
        return response;
    } catch (error) {
        throw error;
    }
};

export const getEmailIntegrationInstructions = async (siteId: string, postBody: IntegrationHtmlRequestType): Promise<AxiosResponse<string>> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_BOOST_CONFIG_ADMIN_API}marketing-automation/${siteId}/email/html`;
        const response = await post(url, { ...postBody }, undefined, undefined, { skipIncludeCredentials: true });
        return response;
    } catch (error) {
        throw error;
    }
};

export const getPreviewHtml = async (siteId: string, postBody: PreviewHtmlRequestType): Promise<AxiosResponse<string>> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_BOOST_CONFIG_ADMIN_API}marketing-automation/${siteId}/email/previewHtml`;
        const response = await post(url, { ...postBody }, undefined, undefined, { skipIncludeCredentials: true });
        return response;
    } catch (error) {
        throw error;
    }
};


export const getSmsIntegrationInstructions = async (siteId: string, params: URLSearchParams): Promise<AxiosResponse<{ productImage: string; productLink: string }>> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_BOOST_CONFIG_ADMIN_API}marketing-automation/${siteId}/sms/recLinks?${params.toString()}`;
        const response = await get(url, undefined, undefined, { skipIncludeCredentials: true });
        return response;
    } catch (error) {
        throw error;
    }
};

export const getConnectedMarketingAutomationProviders = async (siteId: string,): Promise<AxiosResponse<PersonalizedSegmentStatsResponse>> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_BOOST_CONFIG_ADMIN_API}marketing-automation/${siteId}/segment/status`;
        const response = await get(url, undefined, undefined, { skipIncludeCredentials: true });
        return response;
    } catch (error) {
        throw error;
    }
};

export const getSegmentStats = async (siteId: string, provider: string): Promise<AxiosResponse<SegmentStats[]>> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_BOOST_CONFIG_ADMIN_API}marketing-automation/${siteId}/segment/stats?provider=${provider}`;
        const response = await get(url, undefined, undefined, { skipIncludeCredentials: true });
        return response;
    } catch (error) {
        throw error;
    }
};

export const getSiteStatus = async (siteId: string): Promise<AxiosResponse<SystemStatusResponse>> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_BOOST_CONFIG_ADMIN_API}sites/${siteId}/status`;
        const response = await get(url, undefined, undefined, { skipIncludeCredentials: true });
        return response;
    } catch (error) {
        throw error;
    }
};

export const startStatusUpdate = async (siteId: string): Promise<AxiosResponse<void>> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_BOOST_CONFIG_ADMIN_API}sites/${siteId}/update`;
        const response = await post(url, {}, undefined, undefined, { skipIncludeCredentials: true });
        return response;
    } catch (error) {
        throw error;
    }
};

export const startSalesExtraction = async (siteId: string): Promise<AxiosResponse<void>> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_BOOST_CONFIG_ADMIN_API}sites/${siteId}/sales/extract/start`;
        const response = await post(url, {}, undefined, undefined, { skipIncludeCredentials: true });
        return response;
    } catch (error) {
        throw error;
    }
};

export const getSalesExtractionPollStatus = async (siteId: string): Promise<AxiosResponse<SalesExtractionStatusResponse>> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_BOOST_CONFIG_ADMIN_API}sites/${siteId}/sales/extract/status`;
        const response = await get(url, undefined, undefined, { skipIncludeCredentials: true });
        return response;
    } catch (error) {
        throw error;
    }
};

export const cancelStatusUpdate = async (siteId: string): Promise<AxiosResponse<void>> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_BOOST_CONFIG_ADMIN_API}sites/${siteId}/cancel`;
        const response = await post(url, {}, undefined, undefined, { skipIncludeCredentials: true });
        return response;
    } catch (error) {
        throw error;
    }
};

export const restartStatusUpdate = async (siteId: string): Promise<AxiosResponse<void>> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_BOOST_CONFIG_ADMIN_API}sites/${siteId}/restart`;
        const response = await post(url, {}, undefined, undefined, { skipIncludeCredentials: true });
        return response;
    } catch (error) {
        throw error;
    }
};

export const getExclusionStats = async (siteId: string): Promise<AxiosResponse<ExclusionStatsResponse>> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_BOOST_CONFIG_ADMIN_API}sites/${siteId}/exclusions`;
        const response = await get(url, undefined, undefined, { skipIncludeCredentials: true });
        return response;
    } catch (error) {
        throw error;
    }
};

export const getOverallStats = async (siteId: string): Promise<AxiosResponse<OverallStat[]>> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_BOOST_CONFIG_ADMIN_API}sites/${siteId}/recstats`;
        const response = await get(url, undefined, undefined, { skipIncludeCredentials: true });
        return response;
    } catch (error) {
        throw error;
    }
};

export const getPersonalizationCategories = async (siteId: string): Promise<AxiosResponse<PersonalizationCategories[]>> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_BOOST_CONFIG_ADMIN_API}sites/${siteId}/categories`;
        const response = await get(url, undefined, undefined, { skipIncludeCredentials: true });
        return response;
    } catch (error) {
        throw error;
    }
};

export const getPersonalizationSettingsProductDetails = async (siteId: string, productIds: string[]): Promise<AxiosResponse<PersonalizationProductLookup[]>> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_BOOST_CONFIG_ADMIN_API}sites/${siteId}/productLookup`;
        const response = await post(url, { skus: productIds }, undefined, undefined, { skipIncludeCredentials: true });
        return response;
    } catch (error) {
        throw error;
    }
};

export const getPersonalizationSettingsBrands = async (siteId: string): Promise<AxiosResponse<BrandLookupResult[]>> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_BOOST_CONFIG_ADMIN_API}sites/${siteId}/brands`;
        const response = await get(url, undefined, undefined, { skipIncludeCredentials: true });
        return response;
    } catch (error) {
        throw error;
    }
};

export const getSiteRecommendationTemplates = async (siteId: string): Promise<AxiosResponse<SiteRecommendationTemplate[]>> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_BOOST_CONFIG_ADMIN_API}sites/${siteId}/templates`;
        const response = await get(url, undefined, undefined, { skipIncludeCredentials: true });
        return response;
    } catch (error) {
        throw error;
    }
};

export const getSiteRecommendationTemplateParameters = async (siteId: string, params: URLSearchParams): Promise<AxiosResponse<SiteRecommendationTemplateParameter[]>> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_BOOST_CONFIG_ADMIN_API}sites/${siteId}/templates/parameters?${params.toString()}`;
        const response = await get(url, undefined, undefined, { skipIncludeCredentials: true });
        return response;
    } catch (error) {
        throw error;
    }
};

export const publishProfileUpdated = async (siteId: string): Promise<AxiosResponse<void>> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_BOOST_CONFIG_ADMIN_API}sites/${siteId}/profiles/updated`;
        const response = await post(url, undefined, undefined, undefined, { skipIncludeCredentials: true });
        return response;
    } catch (error) {
        throw error;
    }
};

export const publishGlobalExclusionUpdated = async (siteId: string): Promise<AxiosResponse<void>> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_BOOST_CONFIG_ADMIN_API}sites/${siteId}/global-exclusions/updated`;
        const response = await post(url, undefined, undefined, undefined, { skipIncludeCredentials: true });
        return response;
    } catch (error) {
        throw error;
    }
};

export const revokeExternalAuthProviderAuthorization = async (authId: number): Promise<AxiosResponse<void>> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_BOOST_CONFIG_ADMIN_API}external-authorizations/${authId}/customers`;
        const response = await del(url, {}, undefined, { skipIncludeCredentials: true });
        return response;
    } catch (error) {
        throw error;
    }
};

export const externalAuthProviderImportCSVStatus = async (authId: number): Promise<AxiosResponse<AttentiveCSVStatus>> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_BOOST_CONFIG_ADMIN_API}external-authorizations/${authId}/customers/status`;
        const response = await get(url, undefined, undefined, { skipIncludeCredentials: true });
        return response;
    } catch (error) {
        throw error;
    }
};

export const externalAuthProviderImportCSV = async (authId: number, data: File): Promise<AxiosResponse<void>> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_BOOST_CONFIG_ADMIN_API}external-authorizations/${authId}/customers/initialize`;
        const formData = new FormData();
        formData.append('file', data);
        const response = await post(url, formData, undefined, undefined, { skipIncludeCredentials: true });
        return response;
    } catch (error) {
        throw error;
    }
};

export const getSearchCrossSellTerms = async (siteId: string): Promise<AxiosResponse<string[]>> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_BOOST_CONFIG_ADMIN_API}sites/${siteId}/searchTerms`;
        const response = await get(url, undefined, undefined, { skipIncludeCredentials: true });
        return response;
    } catch (error) {
        throw error;
    }
};
