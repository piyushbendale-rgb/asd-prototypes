import React from 'react';
import { useTranslation } from '@/store';
import { BANNER_STATS_METRICS, BannerStatsMetric } from '@/models/Banner';
import MenuItem from '@/components/ui/common/elements/navigation/Menu/MenuItem';
import StandardSelect from '@/components/ui/common/elements/input/Select/StandardSelect';
import { MetricHeaderBox } from '@/components/ui/pages/visual-promotions/banners/styles/Performance.style';

// The Performance column's header: a dropdown naming the metric the column shows and sorts by. Clicks on it stay
// here, so they don't also sort the column (the sort arrow beside it does that).
const MetricHeader: React.FC<
    {
        value: BannerStatsMetric;
        onChange: (_value: BannerStatsMetric) => void;
    }
> = (
    {
        value,
        onChange
    }
) => {
        const { translations } = useTranslation();
        const t = translations.banners!;
        const stop = (event: React.SyntheticEvent) => event.stopPropagation();

        return (
            <MetricHeaderBox onClick={stop} onMouseDown={stop} onKeyDown={stop}>
                <StandardSelect
                    size='small'
                    variant='standard'
                    disableUnderline
                    value={value}
                    inputProps={{ 'aria-label': t.listMetricLabel }}
                    onChange={(event) => onChange(event.target.value as BannerStatsMetric)}
                    data-automationtestid='banner-metric-select'
                >
                    {BANNER_STATS_METRICS.map((metric) => (
                        <MenuItem key={metric} value={metric}>{t[`metric-${metric}`]}</MenuItem>
                    ))}
                </StandardSelect>
            </MetricHeaderBox>
        );
    };

export default MetricHeader;
