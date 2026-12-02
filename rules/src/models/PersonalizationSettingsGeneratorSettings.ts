export interface MinMax {
    minLikelihood: string;
    minCommon: string;
};

export interface Recs {
    salesMonths: string;
    clickStreamWeeks: string;
    searchWeeks?: number;
    numTopSearches?: number;
};

export interface TopSell {
    rangeInDays: string;
    filterTopSellers: string;
};

export interface Similar {
    clickStreamRule: string;
    topSellerRule: string;
};

export interface Settings {
    minMax: MinMax;
    recs: Recs;
    topSell: TopSell;
    similar: Similar;
};

export interface GeneratorSettings {
    version?: number;
    settings: Settings;
};
