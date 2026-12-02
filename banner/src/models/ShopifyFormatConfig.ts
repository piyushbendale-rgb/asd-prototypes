export interface ShopifyFormatConfig {
    delimiter: string | null, //not used
    quoteCharacter: string | null, //not used
    hasHeader: boolean | null, //not used
    excludeOutOfStockVariants: boolean | null,
    includeUnpublished: boolean | null,
    experimentalItemCollectionMap: boolean | null,
    includeMetaFields: boolean | null,
    includeMetaObjects: boolean | null,
    metaFieldNamespaceWhitelist: string | null,
    includeVariantMetaFields: boolean | null,
    includeVariantMetaObjects: boolean | null,
    variantMetaFieldNamespaceWhitelist: string | null,
    locationIds: string[],
    useLocationContext: boolean | null,
    pageSize: string | null,
    publicationId: string | null,
    publicationName: string | null,
    useTranslation: boolean | null,
    localeId: string | null,
    blogTitle: string[] | null,
    hierarchySeparator: string | null, //not used
    multiValuedSeparator: string | null, //not used
    convertMetafieldListValues: boolean | null,
    excludeColumnList: string | null,
    includeDraftStatus: boolean | null,
    excludeArchivedStatus: boolean | null,
    translateMetafieldValues: boolean | null,
    translateMetaobjectValues: boolean | null,
    excludeOutOfStockProducts: boolean | null,
    apiVersion: string,
    type: string,
    filterTags: string,
    variantSummaryAdditionalFields: string,
    includeMediaImageFile: boolean,
    swatchFieldNames: string,
    swatchOptionSourceFieldNames: string,
    downloadCollectionChanges: boolean | null,
    parentIdSourceFieldName: string,
    collectionStatus: string,
    supportCombinedListings: boolean | null,
    trackLocationInventory: boolean | null,
    downloadPublishedVariants: boolean | null,
    groupBySourceFieldName: string | null,
    translateOptions: boolean | null,
    personalizationAnalysisGroupingFields: string[] | null
    personalizationAnalysisGrouping: string[] | null
}
