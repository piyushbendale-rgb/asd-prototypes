export interface PersonalizedSegmentStats {
    platform: string;
    status: {
        isConnected: boolean;
        hasPlatformCustomerData: boolean;
        hasBeaconLoginEvents: boolean;
        segmentDataUploaded: boolean;
    };
    stats: SegmentStats[] | null;
}

export interface PersonalizedSegmentStatsResponse {
    hasPlatformCustomerData: boolean;
    hasBeaconLoginEvents: boolean;
    providers: Record<string, {
        isConnected: boolean;
        segmentDataUploaded: boolean;
    }>;
}

export interface SegmentStats {
    updatedAt: string,
    marketingAutomationProviderRecords: number;
    personalizationRecords: number;
    mappedRecords: number;
    updatedRecords: number;
}
