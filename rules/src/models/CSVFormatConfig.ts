export interface CSVFormatConfig {
    delimiter: string,
    quoteCharacter: string,
    groupBySourceFieldName: string | null,
    personalizationAnalysisGrouping: string[] | null
}
