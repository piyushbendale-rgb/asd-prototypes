import { RecommendationType } from '@/enums/rec-type';

//TODO: To move this into enum
export const REC_TYPE_LABELS: Partial<Record<RecommendationType, string>> = {
    [RecommendationType.topSeller]: 'trendingSiteWide',
    [RecommendationType.topSellerManual]: 'trendingSiteWide',
    [RecommendationType.similarNonUpsell]: 'viewedWithProductsLikeThis',
    [RecommendationType.similarAttPartialMatch]: 'viewedWithProductsLikeThis',
    [RecommendationType.similarAttMatch]: 'viewedWithProductsLikeThis',
    [RecommendationType.similarRelatedItems]: 'viewedWithProductsLikeThis',
    [RecommendationType.clickStreamNonUpsell]: 'viewedTogether',
    [RecommendationType.clickStreamToClickStream]: 'viewedTogether',
    [RecommendationType.clickStreamToBuy]: 'boughtAfterViewing',
    [RecommendationType.crossSellActionToAction]: 'boughtTogether',
    [RecommendationType.similarAtt1Manual]: 'categoryRule',
    [RecommendationType.crossSellAtt1Manual]: 'categoryRule',
    [RecommendationType.similarAtt2Manual]: 'brandRule',
    [RecommendationType.crossSellAtt2Manual]: 'brandRule',
    [RecommendationType.similarManual]: 'featured',
    [RecommendationType.crossSellManual]: 'featured',
    [RecommendationType.crossSellGenomic]: 'boughtWithProductsLikeThis',
    [RecommendationType.crossSellGenomicAtt1]: 'boughtWithProductsLikeThis',
    [RecommendationType.crossSellGenomicAtt2]: 'boughtWithProductsLikeThis',
};

export const WHY_RECOMMENDED_LABELS: Partial<Record<RecommendationType, string>> = {
    [RecommendationType.crossSellActionToAction]: 'commonSalesLabel',
    [RecommendationType.crossSellAttToAtt]: 'commonSalesLabel',
    [RecommendationType.clickStreamNonUpsell]: 'commonViewsLabel',
    [RecommendationType.clickStreamToClickStream]: 'commonViewsLabel',
    [RecommendationType.clickStreamToBuy]: 'commonViewsLabel',
};
