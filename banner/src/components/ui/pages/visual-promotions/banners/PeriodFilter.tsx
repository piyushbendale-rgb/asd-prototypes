import React from 'react';
import dayjs from 'dayjs';
import { OutlinedInput } from '@mui/material';
import { useTranslation } from '@/store';
import { BANNER_STATS_PERIODS, BannerStatsPeriod } from '@/models/Banner';
import MenuItem from '@/components/ui/common/elements/navigation/Menu/MenuItem';
import StandardSelect from '@/components/ui/common/elements/input/Select/StandardSelect';
import { PeriodFilterBox } from '@/components/ui/pages/visual-promotions/banners/styles/PageContent.style';

// The days a period covers: the last <period> days up to and including today, as the stats are counted.
export const periodDates = (period: BannerStatsPeriod) => {
    const to = dayjs();
    const from = to.subtract(period - 1, 'day');
    const format = from.year() === to.year() ? 'MMM D' : 'MMM D, YYYY';
    return { from: from.format(format), to: to.format('MMM D') };
};

// The period the Performance numbers cover (last 7 / 30 / 90 days, default 30), in the toolbar and the Performance
// drawer. Labelled "Performance period" and showing its dates, so it's clear what it filters and which days it means.
const PeriodFilter: React.FC<
    {
        value: BannerStatsPeriod;
        onChange: (_value: BannerStatsPeriod) => void;
    }
> = (
    {
        value,
        onChange
    }
) => {
        const { translations } = useTranslation();
        const t = translations.banners!;
        const optionLabel = (period: BannerStatsPeriod) => {
            const { from, to } = periodDates(period);
            return t.listPeriodOption
                .replace('__period__', t[`listPeriod-${period}`])
                .replace('__from__', from)
                .replace('__to__', to);
        };

        return (
            <PeriodFilterBox>
                <StandardSelect
                    fullWidth
                    size='small'
                    variant='outlined'
                    value={value}
                    label={t.listPeriodLabel}
                    labelId='banner-period-label'
                    input={<OutlinedInput label={t.listPeriodLabel} />}
                    onChange={(event) => onChange(Number(event.target.value) as BannerStatsPeriod)}
                    data-automationtestid='banner-period-filter'
                >
                    {BANNER_STATS_PERIODS.map((period) => (
                        <MenuItem key={period} value={period}>{optionLabel(period)}</MenuItem>
                    ))}
                </StandardSelect>
            </PeriodFilterBox>
        );
    };

export default PeriodFilter;
