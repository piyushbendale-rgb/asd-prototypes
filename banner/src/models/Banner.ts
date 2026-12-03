// PROTOTYPE: new model for the reusable banner library (Merchandising > Visual Promotions > Banners).
// The content fields match a campaign banner (Campaign['contents'][0]) so a library banner can be
// dropped into a campaign unchanged; the library adds name, enabled, placements, schedule and a mobile variant.

export type BannerContentType = 'html' | 'image' | 'video';

// Same placement keys the campaign editor uses (labels: Primary, Secondary, Left, Inline, Footer).
export type BannerPlacement = 'header' | 'banner' | 'left' | 'inline' | 'footer';

export const BANNER_PLACEMENTS: Array<BannerPlacement> = ['header', 'banner', 'left', 'inline', 'footer'];

export type BannerContent = {
    type: BannerContentType;
    src: string;
    href: string;
    alt: string;
    title: string;
    width: string;
    height: string;
    html: string;
    // The asset this content was taken from (Assets library), if any. Typing over the URL or HTML unlinks it.
    assetId?: number | null;
};

// How many product tiles an Inline banner covers in the results grid (columns × rows). Phones show at most 2 columns.
export type BannerInlineSize = {
    columns: number;
    rows: number;
};

export const DEFAULT_INLINE_SIZE: BannerInlineSize = { columns: 1, rows: 1 };

// The desktop results grid is four product tiles wide. An Inline banner starts at a product position (1 = the first
// tile, counted left to right, row by row) and must fit in the row: a 2-column banner can start in columns 1-3.
export const RESULTS_GRID_COLUMNS = 4;

export type BannerCampaignUsage = {
    id: number;
    title: string;
    placement: BannerPlacement;
    // Inline only: the product position the banner starts at in this campaign's results (the console's
    // Content.config.inlineIndex, 1-based).
    position?: number;
};

export type Banner = {
    id: number;
    name: string;
    enabled: boolean;
    // A draft is being worked on: it never shows on the site, whatever enabled and the dates say.
    draft: boolean;
    // Where the banner is designed to fit. A campaign can only place it in one of these.
    placements: Array<BannerPlacement>;
    // Only used when the placement is Inline.
    inlineSize: BannerInlineSize;
    desktop: BannerContent;
    // null: mobile shows the desktop content.
    mobile: BannerContent | null;
    // ISO dates; null start = now, null end = never (same as campaigns).
    startAt: string | null;
    endAt: string | null;
    // Campaigns that use this banner, and where. Set from the banner editor (Campaigns card) or a campaign.
    campaigns: Array<BannerCampaignUsage>;
    createdAt: string;
    updatedAt: string;
};

export type SaveBanner = Omit<Banner, 'id' | 'createdAt' | 'updatedAt'>;

export enum BannerStatus {
    LIVE = 'live',
    SCHEDULED = 'scheduled',
    EXPIRED = 'expired',
    OFF = 'off',
    DRAFT = 'draft',
}

// Banner performance: the Performance summary above the list and the list's Performance columns, over the chosen
// period (days, ending today).
export type BannerStatsPeriod = 7 | 30 | 90;

export const BANNER_STATS_PERIODS: Array<BannerStatsPeriod> = [7, 30, 90];

export const DEFAULT_BANNER_STATS_PERIOD: BannerStatsPeriod = 30;

// The four headline numbers (the summary's tiles, which also sort the table).
export type BannerStatsMetric = 'impressions' | 'clicks' | 'ctr' | 'revenue';

export const BANNER_STATS_METRICS: Array<BannerStatsMetric> = ['impressions', 'clicks', 'ctr', 'revenue'];

export type BannerStatsTotals = {
    impressions: number;
    clicks: number;
    orders: number;
    // In the site's currency.
    revenue: number;
};

export type BannerStatsDay = BannerStatsTotals & {
    // ISO date (YYYY-MM-DD).
    date: string;
};

export type BannerStats = BannerStatsTotals & {
    bannerId: number;
    // One entry per day of the period, oldest first.
    daily: Array<BannerStatsDay>;
    // The same length of time just before the period. All zero: nothing to compare with.
    previous: BannerStatsTotals;
    // Days in the period the banner was showing (fewer than the period: it started, ended or was turned off).
    daysLive: number;
};

export type BannerCampaignStats = BannerStatsTotals & {
    campaignId: number;
    title: string;
    placement: BannerPlacement;
};

export type BannerPlacementStats = BannerStatsTotals & {
    placement: BannerPlacement;
};

// Every banner together, for the summary above the list: totals and days (as one banner's), then where the numbers
// came from (placements, desktop / phones, campaigns).
export type BannerStatsSummary = BannerStatsTotals & {
    daily: Array<BannerStatsDay>;
    previous: BannerStatsTotals;
    placements: Array<BannerPlacementStats>;
    devices: { desktop: BannerStatsTotals; mobile: BannerStatsTotals };
    // Busiest first.
    campaigns: Array<BannerCampaignStats>;
    // Banners shown in the period that have no mobile version of their own.
    shownWithoutMobile: number;
};
