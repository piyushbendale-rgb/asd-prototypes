import React, { useEffect, useState } from 'react';
import { getBannerStatsAction } from '@/store/banners/action';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import { BANNER_STATS_METRICS, BannerStatsMetric, BannerStatsPeriod, BannerStatsSummary, BannerStatsTotals } from '@/models/Banner';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import NoDataBox from '@/components/ui/common/no-data-box/Index';
import Skeleton from '@/components/ui/common/elements/feedback/Skeleton';
import Button from '@/components/ui/common/elements/input/Button/Index';
import Sparkline from '@/components/ui/pages/visual-promotions/banners/Sparkline';
import ChangeLabel from '@/components/ui/pages/visual-promotions/banners/ChangeLabel';
import PeriodFilter from '@/components/ui/pages/visual-promotions/banners/PeriodFilter';
import { dailySeries, formatCount, formatMetric, formatRate } from '@/components/ui/pages/visual-promotions/banners/helpers';
import { Bar, BreakdownHead, Breakdowns, CampaignTable, DeviceBar, DeviceLegend, ExpandRow, PlacementRow, SmallNote, SummaryCard, SummaryHeader, SummaryHint, SummaryTitle, Tile, TileChange, TileGrid, TileLabel, TileValue } from '@/components/ui/pages/visual-promotions/banners/styles/Performance.style';

// Remembered per browser: a viewer's own preference, not shared.
const EXPANDED_KEY = 'banners-summary-expanded';
const TOP_CAMPAIGNS = 5;

const ctrOf = (totals: BannerStatsTotals) => (totals.impressions ? totals.clicks / totals.impressions : 0);

// The where-from breakdowns under the tiles: by placement (CTR), desktop and phones (clicks), top campaigns.
const Breakdown: React.FC<{ summary: BannerStatsSummary }> = ({ summary }) => {
    const { translations } = useTranslation();
    const t = translations.banners!;
    const rate = (totals: BannerStatsTotals) => formatRate(totals.clicks, totals.impressions) ?? t.listNoStatsValue;

    const placements = [...summary.placements].sort((a, b) => ctrOf(b) - ctrOf(a));
    const bestCtr = Math.max(...placements.map(ctrOf), 0) || 1;
    const { desktop, mobile } = summary.devices;
    const deviceClicks = desktop.clicks + mobile.clicks || 1;
    const phoneShare = summary.impressions ? Math.round((mobile.impressions / summary.impressions) * 100) : 0;

    return (
        <Breakdowns data-automationtestid='banner-summary-breakdown'>
            <Box>
                <BreakdownHead><span>{t.summaryByPlacement}</span><span>{t['metric-ctr']}</span></BreakdownHead>
                {placements.map((placement) => (
                    <PlacementRow key={placement.placement}>
                        <div>
                            <span>
                                {t[`placement-${placement.placement}`]}
                                <small> · {t.summaryClicks.replace('__count__', formatCount(placement.clicks))}</small>
                            </span>
                            <span>{rate(placement)}</span>
                        </div>
                        <Bar><span style={{ width: `${Math.round((ctrOf(placement) / bestCtr) * 100)}%` }} /></Bar>
                    </PlacementRow>
                ))}
            </Box>
            <Box>
                <BreakdownHead><span>{t.summaryByDevice}</span><span>{t['metric-clicks']}</span></BreakdownHead>
                <DeviceBar aria-hidden>
                    <span style={{ flex: desktop.clicks / deviceClicks }} />
                    <span style={{ flex: mobile.clicks / deviceClicks }} />
                </DeviceBar>
                <DeviceLegend>
                    <div><small>{t.summaryDesktop}</small>{formatCount(desktop.clicks)} · {rate(desktop)}</div>
                    <div><small>{t.summaryMobile}</small>{formatCount(mobile.clicks)} · {rate(mobile)}</div>
                </DeviceLegend>
                <SmallNote>
                    {t.summaryPhoneShare.replace('__share__', `${phoneShare}%`)}
                    {summary.shownWithoutMobile > 0 && ` ${(summary.shownWithoutMobile === 1 ? t.summaryNoMobileOne : t.summaryNoMobile)
                        .replace('__count__', String(summary.shownWithoutMobile))}`}
                </SmallNote>
            </Box>
            <Box>
                <BreakdownHead><span>{t.summaryTopCampaigns}</span><span>{t['metric-clicks']}</span></BreakdownHead>
                <CampaignTable>
                    <tbody>
                        {summary.campaigns.slice(0, TOP_CAMPAIGNS).map((campaign) => (
                            <tr key={campaign.campaignId}>
                                <td>{campaign.title}</td>
                                <td>{formatCount(campaign.clicks)}</td>
                                <td>{rate(campaign)}</td>
                            </tr>
                        ))}
                    </tbody>
                </CampaignTable>
            </Box>
        </Breakdowns>
    );
};

// Above the list: every banner together over the chosen period. Four numbers (impressions, clicks, CTR, revenue),
// each with its change and a line per day; selecting one sorts the table by it (onSort). Under them, on request,
// where the numbers came from. sortedBy: the number the table is sorted by, if any (that tile is marked).
const PerformanceSummary: React.FC<{ sortedBy: BannerStatsMetric | null; onSort: (_metric: BannerStatsMetric) => void }> = ({ sortedBy, onSort }) => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const t = translations.banners!;
    const { statsSummary: summary, statsLoading, statsPeriod } = useAppSelector((state: RootState) => state.bannersState);
    const [expanded, setExpanded] = useState(false);

    useEffect(() => {
        try {
            setExpanded(window.localStorage.getItem(EXPANDED_KEY) === '1');
        } catch {
            // Storage blocked: start closed.
        }
    }, []);

    const toggle = () => {
        setExpanded(!expanded);
        try {
            window.localStorage.setItem(EXPANDED_KEY, expanded ? '0' : '1');
        } catch {
            // Not remembered; fine.
        }
    };

    const content = () => {
        if (statsLoading) {
            return (
                <TileGrid>
                    {BANNER_STATS_METRICS.map((metric) => (
                        <Box key={metric} sx={{ p: '12px 16px' }}>
                            <Skeleton variant='text' width={80} />
                            <Skeleton variant='text' width={120} height={32} />
                            <Skeleton variant='rounded' height={32} sx={{ mt: 1 }} />
                        </Box>
                    ))}
                </TileGrid>
            );
        }
        if (!summary) {
            return (
                <Box>
                    <NoDataBox text={t.summaryLoadFailed} />
                    <Button
                        variant='outlined'
                        sx={{ mt: 2 }}
                        onClick={() => appDispatch(getBannerStatsAction(statsPeriod))}
                        data-automationtestid='banner-summary-retry'
                    >
                        {t.summaryRetry}
                    </Button>
                </Box>
            );
        }
        if (summary.impressions === 0) return <NoDataBox text={t.summaryNoneShown} />;
        return (
            <>
                <TileGrid role='group' aria-label={t.summaryTitle}>
                    {BANNER_STATS_METRICS.map((metric) => {
                        const value = formatMetric(summary, metric);
                        return (
                            <Tile
                                key={metric}
                                type='button'
                                selected={sortedBy === metric}
                                aria-pressed={sortedBy === metric}
                                aria-label={t.summarySortAriaLabel.replace('__metric__', t[`metric-${metric}`]).replace('__value__', value)}
                                onClick={() => onSort(metric)}
                                data-automationtestid={`banner-summary-${metric}`}
                            >
                                <TileLabel>{t[`metric-${metric}`]}</TileLabel>
                                <TileValue>{value}</TileValue>
                                <TileChange>
                                    <ChangeLabel current={summary} previous={summary.previous} metric={metric} />
                                    {t.summaryVsPrevious.replace('__days__', String(statsPeriod))}
                                </TileChange>
                                <Sparkline values={dailySeries(summary.daily, metric)} fluid height={32} />
                            </Tile>
                        );
                    })}
                </TileGrid>
                {expanded && <Breakdown summary={summary} />}
                <ExpandRow>
                    <Button
                        variant='text'
                        onClick={toggle}
                        aria-expanded={expanded}
                        endIcon={expanded ? <Icons.ExpandLess /> : <Icons.ExpandMore />}
                        data-automationtestid='banner-summary-expand'
                    >
                        {expanded ? t.summaryHideBreakdown : t.summaryShowBreakdown}
                    </Button>
                </ExpandRow>
            </>
        );
    };

    return (
        <SummaryCard component='section' aria-labelledby='banner-summary-title' data-automationtestid='banner-summary'>
            <SummaryHeader>
                <SummaryTitle id='banner-summary-title'>{t.summaryTitle}</SummaryTitle>
                <SummaryHint>{t.summaryHint}</SummaryHint>
                <PeriodFilter
                    value={statsPeriod}
                    onChange={(period: BannerStatsPeriod) => appDispatch(getBannerStatsAction(period))}
                />
            </SummaryHeader>
            {content()}
        </SummaryCard>
    );
};

export default PerformanceSummary;
