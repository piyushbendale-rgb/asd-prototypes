export interface ExclusionStatsResponse {
    globalExclusions: Record<string, number>;
    contextualGroupings: Record<string, number>;
    boostRules: Record<string, number>;
    inactiveProducts: Record<string, number>;
    percentExcluded: number;
    percentInactive: number;
    totalExcluded: number;
    totalInactive: number;
    acceptablePercentExcludedThreshold?: number;
}

export interface ExclusionStats {
    globalExclusions: { name: string, value: number, headRow?: boolean }[];
    contextualGroupings: { name: string, value: number }[];
    boostRules: { name: string, value: number }[];
    inactiveProducts: { name: string, value: number }[];
    percentExcluded: number;
    percentInactive: number;
    totalExcluded: number;
    totalInactive: number;
    acceptablePercentExcludedThreshold?: number;
}

export interface OverallStat {
    name: string;
    stat: string;
    helperText?: string;
    isPublic: boolean;
};

export interface ExclusionStatRows {
    rows: { name: string, value: string | number, headRow?: boolean }[];
    pinned: string[];
};
