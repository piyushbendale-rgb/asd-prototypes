import React from 'react';
import dayjs from 'dayjs';
import { useTranslation } from '@/store';
import { BANNER_STATS_PERIODS, BannerStatsPeriod } from '@/models/Banner';
import Button from '@/components/ui/common/elements/input/Button/Index';
import ButtonGroup from '@/components/ui/common/elements/input/ButtonGroup';
import { PeriodDates, PeriodTabs } from '@/components/ui/pages/visual-promotions/banners/styles/Performance.style';

// The days a period covers: the last <period> days up to and including today, as the stats are counted.
export const periodDates = (period: BannerStatsPeriod) => {
    const to = dayjs();
    const from = to.subtract(period - 1, 'day');
    const format = from.year() === to.year() ? 'MMM D' : 'MMM D, YYYY';
    return { from: from.format(format), to: to.format('MMM D') };
};

// The period the Performance numbers cover (last 7 / 30 / 90 days, default 30), as tabs in the summary card. The
// dates sit beside them, so it's clear which days the numbers mean.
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
        const { from, to } = periodDates(value);

        return (
            <PeriodTabs>
                <PeriodDates aria-live='polite'>{t.listPeriodDates.replace('__from__', from).replace('__to__', to)}</PeriodDates>
                <ButtonGroup aria-label={t.listPeriodLabel} data-automationtestid='banner-period-filter'>
                    {BANNER_STATS_PERIODS.map((period) => (
                        <Button
                            key={period}
                            variant='outlined'
                            aria-pressed={value === period}
                            aria-label={t[`listPeriod-${period}`]}
                            onClick={() => onChange(period)}
                            data-automationtestid={`banner-period-${period}`}
                        >
                            {t[`listPeriodTab-${period}`]}
                        </Button>
                    ))}
                </ButtonGroup>
            </PeriodTabs>
        );
    };

export default PeriodFilter;
