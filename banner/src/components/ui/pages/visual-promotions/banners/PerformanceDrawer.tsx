import dayjs from 'dayjs';
import React, { useEffect, useMemo, useState } from 'react';
import theme from '@/components/theme';
import { Bar, BarChart, ResponsiveContainer, Tooltip as ChartTooltip, XAxis, YAxis } from 'recharts';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import { BANNER_STATS_METRICS, Banner, BannerStatsMetric, BannerStatsTotals } from '@/models/Banner';
import { closePerformanceAction, getBannerStatsAction, getPerformanceDetailAction } from '@/store/banners/action';
import Box from '@/components/ui/common/elements/layout/Box';
import Drawer from '@/components/ui/common/elements/navigation/Drawer';
import NoDataBox from '@/components/ui/common/no-data-box/Index';
import Skeleton from '@/components/ui/common/elements/feedback/Skeleton';
import Button from '@/components/ui/common/elements/input/Button/Index';
import IconButton from '@/components/ui/common/elements/input/Button/IconButton';
import PeriodFilter from '@/components/ui/pages/visual-promotions/banners/PeriodFilter';
import useOpenBanner from '@/components/ui/pages/visual-promotions/banners/useOpenBanner';
import { dailySeries } from '@/components/ui/pages/visual-promotions/banners/PerformanceCell';
import { StatusChip } from '@/components/ui/pages/visual-promotions/banners/styles/BannersList.style';
import { formatMetric, formatRate, formatCount, getBannerStatus, metricChange, usedInLabel } from '@/components/ui/pages/visual-promotions/banners/helpers';
import { BreakdownTable, ChangeText, ChartBox, DeviceRow, DRAWER_WIDTH, DrawerBody, DrawerEyebrow, DrawerFooter, DrawerHeader, DrawerMeta, DrawerPeriod, DrawerTitle, DrawerTitleBlock, KpiGrid, KpiLabel, KpiTile, KpiValue, SectionTitle, ShareBar, SmallNote } from '@/components/ui/pages/visual-promotions/banners/styles/Performance.style';

// One banner's performance, opened from the list's Performance cell or the row menu (View Performance). A right-hand
// drawer over the list, as the search preview's facet drawer. It shares the list's period: changing it here changes
// the list too. The four numbers pick what the chart shows; it starts on the list's metric.
const PerformanceDrawer: React.FC<{ metric: BannerStatsMetric }> = ({ metric }) => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const t = translations.banners!;
    const openBanner = useOpenBanner();
    const { banners, performanceBannerId, performanceDetail, performanceLoading, statsPeriod } = useAppSelector((state: RootState) => state.bannersState);
    // Kept while the drawer slides out, so its content doesn't vanish mid-animation.
    const [banner, setBanner] = useState<Banner | null>(null);
    const [chartMetric, setChartMetric] = useState<BannerStatsMetric>(metric);

    useEffect(() => {
        if (performanceBannerId === null) return;
        setBanner(banners.find((b: Banner) => b.id === performanceBannerId) ?? null);
        setChartMetric(metric);
        // Only when a banner is opened: the list's metric shouldn't move the chart afterwards.
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [performanceBannerId]);

    const close = () => appDispatch(closePerformanceAction());
    const detail = performanceDetail && performanceDetail.bannerId === banner?.id ? performanceDetail : null;
    const hasData = !!detail && detail.impressions > 0;

    const chartData = useMemo(() => (
        detail
            ? detail.daily.map((day, i) => ({ date: day.date, value: dailySeries(detail, chartMetric)[i] }))
            : []
    ), [detail, chartMetric]);

    const formatAxis = (value: number) => {
        if (chartMetric === 'ctr') return `${(value * 100).toFixed(1)}%`;
        const short = value >= 1000 ? `${Math.round(value / 100) / 10}k` : String(Math.round(value));
        return chartMetric === 'revenue' ? `$${short}` : short;
    };
    const formatTooltip = (value: number) => {
        if (chartMetric === 'ctr') return `${(value * 100).toFixed(1)}%`;
        if (chartMetric === 'revenue') return formatMetric({ impressions: 1, clicks: 0, orders: 0, revenue: value }, 'revenue');
        return formatCount(value);
    };

    const deviceRow = (label: string, totals: BannerStatsTotals) => {
        const share = detail && detail.impressions ? totals.impressions / detail.impressions : 0;
        return (
            <DeviceRow key={label}>
                <span>{label}</span>
                <ShareBar><span style={{ width: `${Math.round(share * 100)}%` }} /></ShareBar>
                <span>
                    {t.performanceDeviceShare
                        .replace('__share__', `${Math.round(share * 100)}%`)
                        .replace('__ctr__', formatRate(totals.clicks, totals.impressions) ?? t.listNoStatsValue)}
                </span>
            </DeviceRow>
        );
    };

    const body = () => {
        if (!banner) return null;
        if (performanceLoading && !detail) {
            return (
                <>
                    <KpiGrid>
                        {BANNER_STATS_METRICS.map((m) => <Skeleton key={m} variant='rounded' height={74} />)}
                    </KpiGrid>
                    <Skeleton variant='rounded' height={200} />
                    <Skeleton variant='rounded' height={120} />
                </>
            );
        }
        if (!detail) {
            return (
                <Box>
                    <NoDataBox text={t.performanceLoadFailed} />
                    <Button variant='outlined' sx={{ mt: 2 }} onClick={() => appDispatch(getPerformanceDetailAction(banner.id))} data-automationtestid='banner-performance-retry'>
                        {t.performanceRetry}
                    </Button>
                </Box>
            );
        }
        if (!hasData) {
            return <NoDataBox text={banner.campaigns.length === 0 ? t.performanceNoDataNotUsed : t.performanceNoData} />;
        }
        return (
            <>
                <Box>
                    <KpiGrid role='group' aria-label={t.performanceChartHint}>
                        {BANNER_STATS_METRICS.map((m) => {
                            const change = metricChange(detail, detail.previous, m);
                            const direction = !change ? 'new' : change.change > 0 ? 'up' : change.change < 0 ? 'down' : 'flat';
                            return (
                                <KpiTile
                                    key={m}
                                    type='button'
                                    selected={chartMetric === m}
                                    aria-pressed={chartMetric === m}
                                    onClick={() => setChartMetric(m)}
                                    data-automationtestid={`banner-performance-kpi-${m}`}
                                >
                                    <KpiLabel>{t[`metric-${m}`]}</KpiLabel>
                                    <KpiValue>{formatMetric(detail, m)}</KpiValue>
                                    <ChangeText direction={direction}>
                                        {change
                                            ? t.performanceVsPrevious.replace('__change__', change.label).replace('__days__', String(statsPeriod))
                                            : t.performanceNew}
                                    </ChangeText>
                                </KpiTile>
                            );
                        })}
                    </KpiGrid>
                    <SmallNote sx={{ mt: 1.5 }}>
                        {t.performanceOrdersSummary
                            .replace('__orders__', formatCount(detail.orders))
                            .replace('__rate__', formatRate(detail.orders, detail.clicks) ?? t.listNoStatsValue)}
                    </SmallNote>
                </Box>

                <Box>
                    <SectionTitle>{t.performanceChartTitle.replace('__metric__', t[`metric-${chartMetric}`])}</SectionTitle>
                    <ChartBox data-automationtestid='banner-performance-chart'>
                        <ResponsiveContainer>
                            <BarChart data={chartData}>
                                <YAxis tick={{ fontSize: 10 }} width={44} tickFormatter={formatAxis} axisLine={false} tickLine={false} />
                                <XAxis
                                    dataKey='date'
                                    interval='preserveStartEnd'
                                    tick={{ fontSize: 10 }}
                                    tickFormatter={(date: string) => dayjs(date).format('MMM D')}
                                    tickLine={false}
                                />
                                <ChartTooltip
                                    cursor={{ fill: theme.palette.athos.custom04 }}
                                    formatter={(value: number) => [formatTooltip(value), t[`metric-${chartMetric}`]]}
                                    labelFormatter={(date: string) => dayjs(date).format('MMMM D, YYYY')}
                                />
                                <Bar dataKey='value' fill={theme.palette.primary.light} radius={[2, 2, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </ChartBox>
                </Box>

                {detail.campaigns.length > 0 &&
                    <Box>
                        <SectionTitle>{t.performanceByCampaign}</SectionTitle>
                        <BreakdownTable data-automationtestid='banner-performance-campaigns'>
                            <thead>
                                <tr>
                                    <th scope='col'>{t.performanceColumnCampaign}</th>
                                    {BANNER_STATS_METRICS.map((m) => <th key={m} scope='col'>{t[`metric-${m}`]}</th>)}
                                </tr>
                            </thead>
                            <tbody>
                                {detail.campaigns.map((campaign) => (
                                    <tr key={campaign.campaignId}>
                                        <td>
                                            {campaign.title}
                                            <small>{t[`placement-${campaign.placement}`]}</small>
                                        </td>
                                        {BANNER_STATS_METRICS.map((m) => <td key={m}>{formatMetric(campaign, m)}</td>)}
                                    </tr>
                                ))}
                            </tbody>
                        </BreakdownTable>
                    </Box>
                }

                <Box>
                    <SectionTitle>{t.performanceByDevice}</SectionTitle>
                    {deviceRow(t.performanceDesktop, detail.devices.desktop)}
                    {deviceRow(t.performanceMobile, detail.devices.mobile)}
                </Box>

                <SmallNote>{t.performanceDefinitions}</SmallNote>
            </>
        );
    };

    const status = banner ? getBannerStatus(banner) : null;

    return (
        <Drawer
            anchor='right'
            variant='temporary'
            open={performanceBannerId !== null}
            onClose={close}
            PaperProps={{ sx: { width: `${DRAWER_WIDTH}px`, maxWidth: '100vw', display: 'flex', flexDirection: 'column' } }}
            data-automationtestid='banner-performance-drawer'
        >
            {banner &&
                <>
                    <DrawerHeader>
                        <DrawerTitleBlock>
                            <DrawerEyebrow>{t.performanceDrawerEyebrow}</DrawerEyebrow>
                            <DrawerTitle component='h2'>{banner.name}</DrawerTitle>
                            <DrawerMeta>
                                {status && <StatusChip size='small' status={status} label={t[`status-${status}`]} />}
                                <span>{usedInLabel(banner.campaigns.length, translations)}</span>
                            </DrawerMeta>
                        </DrawerTitleBlock>
                        <IconButton icon='Close' aria-label={t.performanceDrawerClose} onClick={close} data-automationtestid='banner-performance-close' />
                    </DrawerHeader>
                    <DrawerBody>
                        <DrawerPeriod>
                            <PeriodFilter value={statsPeriod} onChange={(period) => appDispatch(getBannerStatsAction(period))} />
                        </DrawerPeriod>
                        {body()}
                    </DrawerBody>
                    <DrawerFooter>
                        <Button variant='outlined' onClick={() => openBanner(banner, 'edit')} data-automationtestid='banner-performance-edit'>
                            {t.performanceDrawerEdit}
                        </Button>
                        <Button variant='contained' onClick={close} data-automationtestid='banner-performance-done'>
                            {t.performanceDrawerDone}
                        </Button>
                    </DrawerFooter>
                </>
            }
        </Drawer>
    );
};

export default PerformanceDrawer;
