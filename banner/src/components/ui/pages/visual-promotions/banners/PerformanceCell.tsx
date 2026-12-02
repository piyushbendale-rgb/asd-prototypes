import React from 'react';
import { useAppDispatch, useTranslation } from '@/store';
import { openPerformanceAction } from '@/store/banners/action';
import { Banner, BannerStats, BannerStatsMetric } from '@/models/Banner';
import Tooltip from '@/components/ui/common/elements/data-display/Tooltip';
import Sparkline from '@/components/ui/pages/visual-promotions/banners/Sparkline';
import { formatMetric, metricChange } from '@/components/ui/pages/visual-promotions/banners/helpers';
import { ChangeText, NoStats, PerformanceButton, PerformanceValue } from '@/components/ui/pages/visual-promotions/banners/styles/Performance.style';

// The daily series behind the sparkline for one metric (CTR per day is that day's clicks ÷ impressions).
export const dailySeries = (stats: BannerStats, metric: BannerStatsMetric) =>
    stats.daily.map((day) => (metric === 'ctr' ? (day.impressions ? day.clicks / day.impressions : 0) : day[metric]));

// The list's Performance cell: the chosen metric's value, a sparkline of it per day and the change from the previous
// period (or "New"). The whole cell is a button that opens the banner's Performance drawer. A banner that wasn't
// showing in the period gets "—".
const PerformanceCell: React.FC<{ banner: Banner; stats: BannerStats | null; metric: BannerStatsMetric; failed: boolean }> = ({ banner, stats, metric, failed }) => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const t = translations.banners!;

    if (!stats || stats.impressions === 0) {
        if (failed) return <NoStats>{t.listNoStatsValue}</NoStats>;
        return (
            <Tooltip title={t.listNoStatsTooltip} placement='top'>
                <NoStats aria-label={t.listNoStatsTooltip}>{t.listNoStatsValue}</NoStats>
            </Tooltip>
        );
    }

    const change = metricChange(stats, stats.previous, metric);
    const direction = !change ? 'new' : change.change > 0 ? 'up' : change.change < 0 ? 'down' : 'flat';
    const value = formatMetric(stats, metric);
    const changeLabel = change ? change.label : t.listTrendNew;

    return (
        <PerformanceButton
            type='button'
            onClick={() => appDispatch(openPerformanceAction(banner.id))}
            aria-label={t.listPerformanceAriaLabel
                .replace('__name__', banner.name)
                .replace('__metric__', t[`metric-${metric}`])
                .replace('__value__', value)
                .replace('__change__', changeLabel)}
            data-automationtestid='banner-performance-cell'
        >
            <PerformanceValue>{value}</PerformanceValue>
            <Sparkline values={dailySeries(stats, metric)} />
            <ChangeText direction={direction}>{changeLabel}</ChangeText>
        </PerformanceButton>
    );
};

export default PerformanceCell;
