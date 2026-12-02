// PROTOTYPE: fictional performance numbers for the Banners list: each banner's Performance columns and the summary of
// every banner above the list.
// Made up per banner from a small profile and only counted on days the banner could really have shown: not a draft,
// used in at least one campaign, inside its schedule, enabled (a disabled banner stopped on its last update) and
// created by then. So a scheduled, draft or unused banner has nothing, and a banner that started six days ago has
// six days of numbers and no previous period to compare with. The same banner and day always give the same numbers.
import { Banner, BannerCampaignStats, BannerPlacement, BannerStats, BannerStatsDay, BannerStatsPeriod, BannerStatsSummary, BannerStatsTotals } from '@/models/Banner';

// One banner's numbers split across its campaigns and between desktop and phones (summed into the summary).
type BannerStatsDetail = BannerStats & {
    campaigns: Array<BannerCampaignStats>;
    devices: { desktop: BannerStatsTotals; mobile: BannerStatsTotals };
};

type Profile = {
    // Impressions on an average day.
    perDay: number;
    // Clicks per impression.
    ctr: number;
    // Orders per click.
    conversion: number;
    // Average order value, in dollars.
    orderValue: number;
    // Growth across the 180 days the numbers cover (1 = flat, 1.3 = 30% more by today).
    growth?: number;
    // Share of impressions on phones (the rest is desktop), and how phone CTR compares with desktop.
    mobileShare?: number;
    mobileCtr?: number;
};

const PROFILES: Record<number, Profile> = {
    1: { perDay: 5200, ctr: 0.031, conversion: 0.042, orderValue: 92, mobileShare: 0.62, mobileCtr: 1.15 },
    2: { perDay: 3800, ctr: 0.009, conversion: 0.06, orderValue: 78, growth: 1.25, mobileShare: 0.55, mobileCtr: 0.8 },
    4: { perDay: 7400, ctr: 0.044, conversion: 0.051, orderValue: 110, growth: 1.8, mobileShare: 0.58 },
    6: { perDay: 900, ctr: 0.016, conversion: 0.03, orderValue: 55, mobileShare: 0.4 },
    7: { perDay: 2100, ctr: 0.012, conversion: 0.011, orderValue: 64, growth: 0.85, mobileShare: 0.48, mobileCtr: 0.7 },
    901: { perDay: 6100, ctr: 0.027, conversion: 0.038, orderValue: 124 },
    903: { perDay: 1400, ctr: 0.007, conversion: 0.02, orderValue: 70, growth: 0.7 },
};

const DAY_MS = 24 * 60 * 60 * 1000;
const HISTORY_DAYS = 180;
const ZERO: BannerStatsTotals = { impressions: 0, clicks: 0, orders: 0, revenue: 0 };

// Small deterministic PRNG (mulberry32), so numbers don't jump between reloads.
const random = (seed: number) => {
    let t = (seed + 0x6D2B79F5) | 0;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

// Banners without a hand-made profile (copies for the limit tweak) get one from their id.
const profileFor = (banner: Banner): Profile | null => {
    if (PROFILES[banner.id]) return PROFILES[banner.id];
    // Made in this session (ids from 100 up to the limit copies): too new to have numbers.
    if (banner.id >= 100 && banner.id < 1000) return null;
    const r = (n: number) => random(banner.id * 7 + n);
    return { perDay: 600 + Math.round(r(1) * 5000), ctr: 0.005 + r(2) * 0.035, conversion: 0.01 + r(3) * 0.05, orderValue: 50 + Math.round(r(4) * 80) };
};

const time = (iso: string | null) => (iso ? new Date(iso).getTime() : null);

// Could the banner have shown on this day (the day's midday)?
const isLiveOn = (banner: Banner, day: number) => {
    const start = time(banner.startAt);
    const end = time(banner.endAt);
    const created = time(banner.createdAt) ?? 0;
    const updated = time(banner.updatedAt) ?? 0;
    if (banner.draft || banner.campaigns.length === 0) return false;
    if (day < created) return false;
    if (start !== null && day < start) return false;
    if (end !== null && day > end) return false;
    if (!banner.enabled && day > updated) return false;
    return true;
};

const todayNoon = () => {
    const now = new Date();
    return Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate(), 12);
};

// One day's numbers, unrounded (a low-converting banner would otherwise round to no orders at all). daysAgo 0 = today.
const dayFor = (banner: Banner, profile: Profile, daysAgo: number, today: number): BannerStatsTotals => {
    const day = today - daysAgo * DAY_MS;
    if (!isLiveOn(banner, day)) return ZERO;
    const seed = banner.id * 1000 + daysAgo;
    // Busier at the weekend, plus day-to-day noise and the profile's growth over time.
    const weekday = new Date(day).getUTCDay();
    const week = weekday === 0 || weekday === 6 ? 1.18 : weekday === 1 ? 0.9 : 1;
    const growth = 1 + ((profile.growth ?? 1) - 1) * (1 - daysAgo / HISTORY_DAYS);
    const impressions = profile.perDay * week * growth * (0.82 + random(seed) * 0.36);
    const clicks = impressions * profile.ctr * (0.85 + random(seed + 1) * 0.3);
    const orders = clicks * profile.conversion * (0.7 + random(seed + 2) * 0.6);
    const revenue = orders * profile.orderValue * (0.8 + random(seed + 3) * 0.4);
    return { impressions, clicks, orders, revenue };
};

const add = (a: BannerStatsTotals, b: BannerStatsTotals): BannerStatsTotals => ({
    impressions: a.impressions + b.impressions,
    clicks: a.clicks + b.clicks,
    orders: a.orders + b.orders,
    revenue: a.revenue + b.revenue,
});

const round = (totals: BannerStatsTotals): BannerStatsTotals => ({
    impressions: Math.round(totals.impressions),
    clicks: Math.round(totals.clicks),
    orders: Math.round(totals.orders),
    revenue: Math.round(totals.revenue),
});

const scale = (totals: BannerStatsTotals, by: { impressions: number; clicks: number }): BannerStatsTotals => ({
    impressions: totals.impressions * by.impressions,
    clicks: totals.clicks * by.clicks,
    orders: totals.orders * by.clicks,
    revenue: totals.revenue * by.clicks,
});

type Raw = { profile: Profile | null; days: Array<BannerStatsTotals & { date: string }>; total: BannerStatsTotals; previous: BannerStatsTotals };

const rawStats = (banner: Banner, period: BannerStatsPeriod): Raw => {
    const today = todayNoon();
    const profile = profileFor(banner);
    // Oldest first: index 0 is (period - 1) days ago, the last entry is today.
    const days = Array.from({ length: period }, (_, i) => {
        const daysAgo = period - 1 - i;
        const totals = profile ? dayFor(banner, profile, daysAgo, today) : ZERO;
        return { ...totals, date: new Date(today - daysAgo * DAY_MS).toISOString().slice(0, 10) };
    });
    const previous = profile
        ? Array.from({ length: period }, (_, i) => dayFor(banner, profile, period + i, today)).reduce(add, ZERO)
        : ZERO;
    return { profile, days, total: days.reduce<BannerStatsTotals>(add, ZERO), previous };
};

const toStats = (banner: Banner, raw: Raw): BannerStats => ({
    bannerId: banner.id,
    ...round(raw.total),
    daily: raw.days.map((day): BannerStatsDay => ({ ...round(day), date: day.date })),
    previous: round(raw.previous),
    daysLive: raw.days.filter((day) => day.impressions > 0).length,
});

// The list: every banner, totals and daily numbers.
export const bannerStats = (banners: Array<Banner>, period: BannerStatsPeriod): Array<BannerStats> =>
    banners.map((banner) => toStats(banner, rawStats(banner, period)));

// One banner, plus how its numbers split across its campaigns and between desktop and phones.
const bannerStatsDetail = (banner: Banner, period: BannerStatsPeriod): BannerStatsDetail => {
    const raw = rawStats(banner, period);
    const stats = toStats(banner, raw);
    // Each campaign's share is fixed per banner and campaign; the busiest campaign comes first.
    const weights = banner.campaigns.map((campaign) => 0.4 + random(banner.id * 31 + campaign.id));
    const weightTotal = weights.reduce((sum, w) => sum + w, 0) || 1;
    const campaigns = banner.campaigns
        .map((campaign, i) => {
            const share = weights[i] / weightTotal;
            // CTR varies a little by campaign.
            const ctrFactor = 0.8 + random(banner.id * 37 + campaign.id) * 0.4;
            return {
                campaignId: campaign.id,
                title: campaign.title,
                placement: campaign.placement,
                ...round(scale(raw.total, { impressions: share, clicks: share * ctrFactor })),
            };
        })
        .sort((a, b) => b.impressions - a.impressions);
    const mobileShare = raw.profile?.mobileShare ?? 0.5;
    const mobileCtr = raw.profile?.mobileCtr ?? 1;
    // Split clicks so the phone CTR is mobileCtr × the desktop CTR and the two add up to the total.
    const mobileClickShare = (mobileShare * mobileCtr) / (mobileShare * mobileCtr + (1 - mobileShare));
    return {
        ...stats,
        campaigns,
        devices: {
            desktop: round(scale(raw.total, { impressions: 1 - mobileShare, clicks: 1 - mobileClickShare })),
            mobile: round(scale(raw.total, { impressions: mobileShare, clicks: mobileClickShare })),
        },
    };
};

// Every banner together: totals and days summed, then by placement (from each banner's campaigns), desktop / phones
// and campaign (a campaign that shows several banners adds them up). Busiest campaign first.
export const bannerStatsSummary = (banners: Array<Banner>, period: BannerStatsPeriod): BannerStatsSummary => {
    const details = banners.map((banner) => bannerStatsDetail(banner, period));
    const sum = (list: Array<BannerStatsTotals>) => list.reduce<BannerStatsTotals>(add, ZERO);
    const daily = (details[0]?.daily ?? []).map((day, i): BannerStatsDay => ({
        ...sum(details.map((detail) => detail.daily[i])),
        date: day.date,
    }));
    const placements = new Map<BannerPlacement, BannerStatsTotals>();
    const campaigns = new Map<number, BannerCampaignStats>();
    details.forEach((detail) => detail.campaigns.forEach((campaign) => {
        placements.set(campaign.placement, add(placements.get(campaign.placement) ?? ZERO, campaign));
        const seen = campaigns.get(campaign.campaignId);
        campaigns.set(campaign.campaignId, seen ? { ...seen, ...add(seen, campaign) } : campaign);
    }));
    return {
        ...sum(details),
        daily,
        previous: sum(details.map((detail) => detail.previous)),
        placements: [...placements.entries()]
            .filter(([, totals]) => totals.impressions > 0)
            .map(([placement, totals]) => ({ placement, ...totals })),
        devices: {
            desktop: sum(details.map((detail) => detail.devices.desktop)),
            mobile: sum(details.map((detail) => detail.devices.mobile)),
        },
        campaigns: [...campaigns.values()].filter((campaign) => campaign.impressions > 0).sort((a, b) => b.clicks - a.clicks),
        shownWithoutMobile: banners.filter((banner, i) => details[i].impressions > 0 && !banner.mobile).length,
    };
};
