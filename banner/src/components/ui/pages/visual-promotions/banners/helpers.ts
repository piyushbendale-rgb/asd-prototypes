import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc';
import escape from 'lodash/escape';
import { Translations } from '@/store/translations/translation-types';
import { Banner, BannerStatsMetric, BannerStatsTotals, BannerStatus } from '@/models/Banner';

dayjs.extend(utc);

// Same rules as a campaign's status (campaigns/CampaignList getStatus): no start = now, no end = forever.
// A draft is Draft and a switched-off banner is Disabled, whatever their dates say.
export const getBannerStatus = ({ draft, enabled, startAt, endAt }: Pick<Banner, 'draft' | 'enabled' | 'startAt' | 'endAt'>): BannerStatus => {
    if (draft) return BannerStatus.DRAFT;
    if (!enabled) return BannerStatus.OFF;
    const now = dayjs.utc();
    if (startAt && dayjs.utc(startAt).isAfter(now)) return BannerStatus.SCHEDULED;
    if (endAt && dayjs.utc(endAt).isBefore(now)) return BannerStatus.EXPIRED;
    return BannerStatus.LIVE;
};

// "11/21/2026 - 12/27/2026", "Now - 12/27/2026" (same format as the campaigns list); "Always" with no dates at all.
export const formatSchedule = ({ startAt, endAt }: Pick<Banner, 'startAt' | 'endAt'>, translations: Partial<Translations>) => {
    if (!startAt && !endAt) return translations.banners!.listScheduleAlways;
    const start = startAt ? dayjs(startAt).local().format('MM/DD/YYYY') : translations.banners!.listScheduleNow;
    const end = endAt ? dayjs(endAt).local().format('MM/DD/YYYY') : translations.banners!.listScheduleNever;
    return `${start} - ${end}`;
};

export const usedInLabel = (count: number, translations: Partial<Translations>) => {
    if (count === 0) return translations.banners!.listUsedInNone;
    if (count === 1) return translations.banners!.listUsedInOne;
    return translations.banners!.listUsedInMany.replace('__count__', String(count));
};

// Banner names are typed by merchants; escape them before they go into a translation that holds HTML.
export const withName = (text: string, name: string) => text.replace('__name__', escape(name));

// Search matches the name or a campaign that uses the banner, so "winter" finds the banners on "Homepage — Winter".
export const matchesQuery = (banner: Banner, query: string) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return banner.name.toLowerCase().includes(q) || banner.campaigns.some((c) => c.title.toLowerCase().includes(q));
};

// Last Updated: "29 Nov, 2026 19:30" (three-letter month, 24-hour).
export const formatUpdated = (date: string) => dayjs(date).local().format('DD MMM, YYYY HH:mm');

// ---- Performance numbers -----------------------------------------------------------------------------------------

const countFormat = new Intl.NumberFormat('en-US');
// Whole dollars: the list compares banners, cents add nothing.
const currencyFormat = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });

export const formatCount = (value: number) => countFormat.format(value);

export const formatCurrency = (value: number) => currencyFormat.format(value);

// One decimal place (2.5%); "0%" stays short.
export const formatRate = (part: number, whole: number) => {
    if (!whole) return null;
    const rate = (part / whole) * 100;
    return `${rate === 0 ? 0 : rate.toFixed(1)}%`;
};

// Change from the previous period, e.g. "+12%" / "−8%" (a real minus sign). null: nothing to compare with.
export const trendChange = (current: number, previous: number) => {
    if (!previous) return null;
    const change = Math.round(((current - previous) / previous) * 100);
    return { change, label: `${change > 0 ? '+' : change < 0 ? '−' : ''}${Math.abs(change)}%` };
};

// One metric's value from a set of totals. CTR is a fraction (clicks ÷ impressions); null when there were no
// impressions to divide by.
export const metricValue = (totals: BannerStatsTotals, metric: BannerStatsMetric): number | null => {
    if (metric === 'ctr') return totals.impressions ? totals.clicks / totals.impressions : null;
    return totals[metric];
};

export const formatMetric = (totals: BannerStatsTotals, metric: BannerStatsMetric): string => {
    if (metric === 'ctr') return formatRate(totals.clicks, totals.impressions) ?? '—';
    if (metric === 'revenue') return formatCurrency(totals.revenue);
    return formatCount(totals[metric]);
};

// Why a banner has no numbers for the period, most specific first, written across its empty number columns.
export const noStatsReason = (banner: Banner, translations: Partial<Translations>) => {
    const t = translations.banners!;
    const status = getBannerStatus(banner);
    if (status === BannerStatus.DRAFT) return t.listNoStatsDraft;
    if (banner.campaigns.length === 0) return t.listNoStatsNotUsed;
    if (status === BannerStatus.OFF) return t.listNoStatsOff;
    if (status === BannerStatus.SCHEDULED && banner.startAt) {
        return t.listNoStatsStarts.replace('__date__', dayjs(banner.startAt).local().format('MMM D, YYYY'));
    }
    return t.listNoStatsPeriod;
};

// One metric per day, oldest first, for a sparkline (CTR per day is that day's clicks ÷ impressions).
export const dailySeries = (daily: Array<BannerStatsTotals>, metric: BannerStatsMetric) =>
    daily.map((day) => (metric === 'ctr' ? (day.impressions ? day.clicks / day.impressions : 0) : day[metric]));

// The change in one metric from the previous period. For CTR it's the change in the rate itself (3.0% → 3.3% is +10%).
export const metricChange = (current: BannerStatsTotals, previous: BannerStatsTotals, metric: BannerStatsMetric) => {
    const now = metricValue(current, metric);
    const before = metricValue(previous, metric);
    return now === null || !before ? null : trendChange(now, before);
};
