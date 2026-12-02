export interface IndexHistory {
    activationDate?: string | null;
    scheduledDate?: string | null;
    extractStartDate?: string | null;
    extractEndDate?: string | null;
    transformStartDate?: string | null;
    transformEndDate?: string | null;
    loadStartDate?: string | null;
    loadEndDate?: string | null;
    sessionId?: number;
    totalUserDuration?: number | null;
    createdDate: string;
    sourceRecordCount: number;
    indexRecordCount: number;
    indexVersion: string;
    extractDuration: number
    transformDuration: number;
    loadDuration: number | null;
    totalDuration: number;
    downloadMode: string | null;
}
