export interface XMLFormatConfig {
    uniqueKeyFieldName: string,
    recordElementName: string,
    disableTidy: boolean,
    groupBySourceFieldName: string | null,
    personalizationAnalysisGrouping: string[] | null
}
