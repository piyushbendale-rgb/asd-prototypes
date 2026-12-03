import dayjs from 'dayjs';
import React, { ReactNode, useMemo, useState } from 'react';
import useColumnSize from '@/hooks/useColumnSize';
import { tableLayout } from '@/store/app-config/slice';
import { MRT_Row } from 'material-react-table';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import DataTable from '@/components/ui/common/data-table/Index';
import NoDataBox from '@/components/ui/common/no-data-box/Index';
import Switch from '@/components/ui/common/elements/input/Switch';
import { trackUserflowEventAction } from '@/store/user-flow/action';
import Skeleton from '@/components/ui/common/elements/feedback/Skeleton';
import Tooltip from '@/components/ui/common/elements/data-display/Tooltip';
import DataTableHeader from '@/components/ui/common/data-table/DataTableHeader';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import DataTableActionCell from '@/components/ui/common/data-table/DataTableActionCell';
import { Banner, BannerContentType, BannerStats, BannerStatsMetric, BannerStatsTotals, BannerStatus } from '@/models/Banner';
import { setTableStateAction, updateBannerAction } from '@/store/banners/action';
import MenuAction from '@/components/ui/pages/visual-promotions/banners/MenuAction';
import Sparkline from '@/components/ui/pages/visual-promotions/banners/Sparkline';
import ChangeLabel from '@/components/ui/pages/visual-promotions/banners/ChangeLabel';
import BannerThumbnail from '@/components/ui/pages/visual-promotions/banners/BannerThumbnail';
import useOpenBanner from '@/components/ui/pages/visual-promotions/banners/useOpenBanner';
import { dailySeries, formatMetric, formatSchedule, formatUpdated, getBannerStatus, matchesQuery, metricValue, noStatsReason, usedInLabel } from '@/components/ui/pages/visual-promotions/banners/helpers';
import { BannerCell, Grid, NameBlock, NoDataWrap, NameRow, PlacementTag, ScheduleAlways, ScheduleText, StatusChip, TypeCell, UsedInList, UsedInText } from '@/components/ui/pages/visual-promotions/banners/styles/BannersList.style';
import { FooterLabel, NoDataMessage, NoStats, NumberCell, StatusBlock } from '@/components/ui/pages/visual-promotions/banners/styles/Performance.style';

const TYPE_ICONS: Record<BannerContentType, keyof typeof Icons> = {
    image: 'Image',
    html: 'CodeOutlined',
    video: 'PlayCircleOutlineOutlined',
};

// Which columns the table shows (the Setup / Performance toggle above it).
//  - 'setup': how each banner is set up: on/off, status, schedule, campaigns using it, last update.
//  - 'performance': how each banner did over the summary's period: clicks per day, then one column per number.
export type ListView = 'setup' | 'performance';

// The Enabled column holds only the toggle.
const TOGGLE_CELL_WIDTH = 72;

// Fixed widths for everything but Banner, which takes the rest (at least BANNER_MIN_WIDTH), so either view fits a
// 13-inch laptop (1280px) without scrolling sideways. Number columns are wide enough for their label plus the sort
// arrow and the cell padding (61px), so no label is cut.
const SETUP_WIDTHS = {
    enabled: TOGGLE_CELL_WIDTH,
    status: 126,
    startAt: 214,
    campaigns: 124,
    updatedAt: 170,
};
const PERFORMANCE_WIDTHS = {
    status: 150,
    clicksPerDay: 128,
    impressions: 148,
    clicks: 104,
    ctr: 92,
    revenue: 124,
};
const BANNER_MIN_WIDTH = 220;
// The table sits in a white card: 16px padding and a 1px border each side.
const TABLE_CARD_INSET = 34;

// Sortable column ids per view: a sort kept from the other view is dropped.
const VIEW_COLUMNS: Record<ListView, Array<string>> = {
    setup: ['status', 'name', 'startAt', 'campaigns', 'updatedAt'],
    performance: ['name', 'status', 'impressions', 'clicks', 'ctr', 'revenue'],
};

const sumWidths = (widths: Record<string, number>) => Object.values(widths).reduce((total, width) => total + width, 0);

const hasNumbers = (stats: BannerStats | null | undefined): stats is BannerStats => !!stats && stats.impressions > 0;

const ZERO: BannerStatsTotals = { impressions: 0, clicks: 0, orders: 0, revenue: 0 };

// query: the page's search (PageContent), matched against the name and the campaigns using the banner.
// status: the page's status dropdown (null = all).
// view: the Setup / Performance toggle.
const BannersList: React.FC<
    {
        query: string;
        status: BannerStatus | null;
        view: ListView;
    }
> = (
    {
        query,
        status,
        view
    }
) => {
        const appDispatch = useAppDispatch();
        const { translations } = useTranslation();
        const t = translations.banners!;
        const { banners, tableState, stats, statsLoading, statsPeriod } = useAppSelector((state: RootState) => state.bannersState);
        const [loadingIds, setLoadingIds] = useState<Set<number>>(new Set());
        const getColumnSize = useColumnSize(tableLayout.OPTION_CELL_WIDTH);
        const openBanner = useOpenBanner();
        const isPerformance = view === 'performance';

        // Memoized: the console table treats a new data array as new data and re-renders forever.
        const visible = useMemo(
            () => banners.filter((banner: Banner) => matchesQuery(banner, query) && (!status || getBannerStatus(banner) === status)),
            [banners, query, status]
        );

        // Memoized too: the console table writes a new sort back to the store, so a new array every render would loop.
        const tableSorting = useMemo(() => {
            const sorting = tableState.sorting ?? [];
            const kept = sorting.filter((sort: { id: string }) => VIEW_COLUMNS[view].includes(sort.id));
            return kept.length === sorting.length ? tableState.sorting : kept;
        }, [tableState.sorting, view]);

        const fixedWidth = sumWidths(isPerformance ? PERFORMANCE_WIDTHS : SETUP_WIDTHS);
        const bannerWidth = Math.max(BANNER_MIN_WIDTH, getColumnSize(1, fixedWidth + TABLE_CARD_INSET));

        const handleEnabledChange = async (event: React.ChangeEvent<HTMLInputElement>, banner: Banner) => {
            const { id, createdAt: _createdAt, updatedAt: _updatedAt, ...rest } = banner;
            const enabled = event.target.checked;
            setLoadingIds((ids) => new Set(ids).add(id));
            try {
                await appDispatch(updateBannerAction(id, { ...rest, enabled }, enabled ? t.enabledSnackbarSuccessLabel : t.disabledSnackbarSuccessLabel));
            } catch {
                // The error snackbar is already shown by handleErrorAction.
            } finally {
                setLoadingIds((ids) => {
                    const next = new Set(ids);
                    next.delete(id);
                    return next;
                });
            }
        };

        const statsFor = (banner: Banner) => stats?.[banner.id] ?? null;
        // The footer's totals: the banners in the table (search and status applied).
        const totals = visible.reduce<BannerStatsTotals>((sum: BannerStatsTotals, banner: Banner) => {
            const rowStats = statsFor(banner);
            return rowStats
                ? {
                    impressions: sum.impressions + rowStats.impressions,
                    clicks: sum.clicks + rowStats.clicks,
                    orders: sum.orders + rowStats.orders,
                    revenue: sum.revenue + rowStats.revenue,
                }
                : sum;
        }, ZERO);
        const showTotals = isPerformance && !!stats && !statsLoading;

        // ---- Both views ----------------------------------------------------------------------------------------------

        const statusColumn = {
            accessorKey: 'status',
            accessorFn: (row: Banner) => t[`status-${getBannerStatus(row)}`],
            header: t.listColumnStatusLabel,
            Header: <DataTableHeader text={t.listColumnStatusLabel} />,
            size: isPerformance ? PERFORMANCE_WIDTHS.status : SETUP_WIDTHS.status,
            minSize: tableLayout.MIN_CELL_WIDTH,
            maxSize: tableLayout.MAX_CELL_WIDTH,
            // Filtered by the Status dropdown above the table instead.
            enableColumnFilter: false,
            // On Performance, "Live 7 of 30 days" under the label when the banner only showed for part of the period.
            Cell: ({ row }: { row: MRT_Row<Banner> }) => {
                const rowStatus = getBannerStatus(row.original);
                const chip = <StatusChip size='small' status={rowStatus} label={t[`status-${rowStatus}`]} data-automationtestid='banner-status' />;
                const rowStats = statsFor(row.original);
                if (!isPerformance || statsLoading || !hasNumbers(rowStats) || rowStats.daysLive >= statsPeriod) return chip;
                return (
                    <StatusBlock>
                        {chip}
                        <span>{t.listDaysLive.replace('__days__', String(rowStats.daysLive)).replace('__period__', String(statsPeriod))}</span>
                    </StatusBlock>
                );
            },
        };

        const nameColumn = {
            accessorKey: 'name',
            header: t.listColumnBannerLabel,
            Header: <DataTableHeader text={t.listColumnBannerLabel} />,
            size: bannerWidth,
            minSize: BANNER_MIN_WIDTH,
            maxSize: tableLayout.MAX_CELL_WIDTH,
            sortingFn: 'SortLexicographically',
            enableColumnFilter: false,
            // Name, then the type (icon + label) and where it fits (its placement) on a second line.
            Cell: ({ row, renderedCellValue }: { row: MRT_Row<Banner>, renderedCellValue: ReactNode }) => {
                const TypeIcon = Icons[TYPE_ICONS[row.original.desktop.type]] as React.ElementType;
                return (
                    <BannerCell>
                        <BannerThumbnail content={row.original.desktop} />
                        <NameBlock>
                            <NameRow>
                                <DataTableActionCell onClick={() => openBanner(row.original)}>
                                    {renderedCellValue}
                                </DataTableActionCell>
                            </NameRow>
                            <TypeCell>
                                <TypeIcon />{t[`type-${row.original.desktop.type}`]}
                                {row.original.placements[0] && (
                                    <PlacementTag data-automationtestid='banner-placement'>
                                        {t[`placement-${row.original.placements[0]}`]}
                                    </PlacementTag>
                                )}
                            </TypeCell>
                        </NameBlock>
                    </BannerCell>
                );
            },
            Footer: () => (showTotals ? <FooterLabel>{t.listTotal.replace('__count__', String(visible.length))}</FooterLabel> : null),
        };

        const optionColumn = {
            accessorKey: 'option',
            header: t.listColumnOptionsLabel,
            size: tableLayout.OPTION_CELL_WIDTH,
            minSize: tableLayout.MIN_CELL_WIDTH,
            enableSorting: false,
            enableColumnFilter: false,
            Cell: ({ row }: { row: MRT_Row<Banner> }) => <MenuAction bannerId={row.original.id} />,
        };

        // ---- Setup ---------------------------------------------------------------------------------------------------

        const enabledColumn = {
            accessorKey: 'enabled',
            // No header text and no label beside the toggle: the Status label already says Disabled. The header name
            // stays for screen readers and column menus; each switch is named after its banner.
            header: t.listColumnEnabledLabel,
            Header: () => <></>,
            size: SETUP_WIDTHS.enabled,
            minSize: TOGGLE_CELL_WIDTH,
            enableSorting: false,
            enableColumnFilter: false,
            enableResizing: false,
            Cell: ({ row }: { row: MRT_Row<Banner> }) => (
                <Switch
                    checked={row.original.enabled}
                    onChange={(event) => handleEnabledChange(event, row.original)}
                    // A draft is turned on by finishing it in the editor (Status: Enabled), not from the list.
                    disabled={row.original.draft || loadingIds.has(row.original.id)}
                    isLoading={loadingIds.has(row.original.id)}
                    inputProps={{ 'aria-label': `${t.listColumnEnabledLabel}: ${row.original.name}` }}
                    data-automationtestid='banner-enabled-switch'
                />
            ),
        };

        const scheduleColumn = {
            accessorKey: 'startAt',
            accessorFn: (row: Banner) => formatSchedule(row, translations),
            sortingFn: 'SortDateRange',
            header: t.listColumnScheduleLabel,
            Header: <DataTableHeader text={t.listColumnScheduleLabel} />,
            // No column filter (decided 2026-12-02): sorting is enough.
            enableColumnFilter: false,
            size: SETUP_WIDTHS.startAt,
            minSize: tableLayout.MIN_CELL_WIDTH,
            maxSize: tableLayout.MAX_CELL_WIDTH,
            Cell: ({ row, renderedCellValue }: { row: MRT_Row<Banner>, renderedCellValue: ReactNode }) => (
                !row.original.startAt && !row.original.endAt
                    ? <ScheduleAlways>{renderedCellValue}</ScheduleAlways>
                    : <ScheduleText>{renderedCellValue}</ScheduleText>
            ),
        };

        const usedInColumn = {
            accessorKey: 'campaigns',
            accessorFn: (row: Banner) => usedInLabel(row.campaigns.length, translations),
            sortingFn: (rowA: { original: Banner }, rowB: { original: Banner }) => rowA.original.campaigns.length - rowB.original.campaigns.length,
            header: t.listColumnUsedInLabel,
            Header: <DataTableHeader text={t.listColumnUsedInLabel} />,
            size: SETUP_WIDTHS.campaigns,
            minSize: tableLayout.MIN_CELL_WIDTH,
            maxSize: tableLayout.MAX_CELL_WIDTH,
            enableColumnFilter: false,
            Cell: ({ row, renderedCellValue }: { row: MRT_Row<Banner>, renderedCellValue: ReactNode }) => {
                const { campaigns } = row.original;
                if (campaigns.length === 0) return <UsedInText muted>{renderedCellValue}</UsedInText>;
                return (
                    <Tooltip
                        placement='top'
                        title={
                            <>
                                {t.listUsedInTooltipTitle}
                                <UsedInList>
                                    {campaigns.map((campaign) => (
                                        <li key={campaign.id}>{campaign.title} · {t[`placement-${campaign.placement}`]}</li>
                                    ))}
                                </UsedInList>
                            </>
                        }
                    >
                        <UsedInText tabIndex={0} data-automationtestid='banner-used-in'>{renderedCellValue}</UsedInText>
                    </Tooltip>
                );
            },
        };

        const updatedColumn = {
            accessorKey: 'updatedAt',
            accessorFn: (row: Banner) => dayjs(row.updatedAt).local(),
            sortingFn: 'SortChronologically',
            enableColumnFilter: false,
            header: t.listColumnLastUpdatedLabel,
            Header: <DataTableHeader text={t.listColumnLastUpdatedLabel} />,
            size: SETUP_WIDTHS.updatedAt,
            minSize: tableLayout.MIN_CELL_WIDTH,
            Cell: ({ row }: { row: MRT_Row<Banner> }) => <>{formatUpdated(row.original.updatedAt)}</>,
        };

        // ---- Performance ---------------------------------------------------------------------------------------------

        // Clicks per day as a small line. A banner with no numbers says why here instead, running on across the
        // empty number columns ("Starts Dec 11, 2026. No data yet", "Not in any campaign, so shoppers don't see it").
        const clicksPerDayColumn = {
            accessorKey: 'clicksPerDay',
            header: t.listColumnClicksPerDayLabel,
            Header: <DataTableHeader text={t.listColumnClicksPerDayLabel} />,
            size: PERFORMANCE_WIDTHS.clicksPerDay,
            minSize: PERFORMANCE_WIDTHS.clicksPerDay,
            enableSorting: false,
            enableColumnFilter: false,
            enableResizing: false,
            // Above the cells to its right (each cell is its own layer, z-index 0), so the reason can run across them.
            muiTableBodyCellProps: { sx: { overflow: 'visible', zIndex: 1 } },
            Cell: ({ row }: { row: MRT_Row<Banner> }) => {
                if (statsLoading) return <Skeleton variant='rounded' width={88} height={28} />;
                if (!stats) return <NoStats>{t.listNoStatsValue}</NoStats>;
                const rowStats = statsFor(row.original);
                if (!hasNumbers(rowStats)) {
                    return <NoDataMessage data-automationtestid='banner-no-data'>{noStatsReason(row.original, translations)}</NoDataMessage>;
                }
                return <Sparkline values={dailySeries(rowStats.daily, 'clicks')} />;
            },
        };

        // One number: sorted highest first (no numbers sort last), with its change from the previous period under it.
        const numberColumn = (metric: BannerStatsMetric, label: string) => ({
            accessorKey: metric,
            accessorFn: (row: Banner) => {
                const rowStats = stats?.[row.id];
                return hasNumbers(rowStats) ? metricValue(rowStats, metric) ?? -1 : -1;
            },
            header: label,
            Header: <DataTableHeader text={label} />,
            size: PERFORMANCE_WIDTHS[metric],
            minSize: PERFORMANCE_WIDTHS[metric],
            sortDescFirst: true,
            enableColumnFilter: false,
            // No resize handle: the label and sort arrow need the room.
            enableResizing: false,
            muiTableHeadCellProps: { align: 'right' as const },
            muiTableFooterCellProps: { align: 'right' as const },
            Cell: ({ row }: { row: MRT_Row<Banner> }) => {
                if (statsLoading) return <NumberCell><Skeleton variant='text' width={56} /><Skeleton variant='text' width={36} /></NumberCell>;
                const rowStats = statsFor(row.original);
                if (!stats || !hasNumbers(rowStats)) return null;
                return (
                    <NumberCell>
                        {formatMetric(rowStats, metric)}
                        <ChangeLabel current={rowStats} previous={rowStats.previous} metric={metric} />
                    </NumberCell>
                );
            },
            Footer: () => (showTotals ? <NumberCell><FooterLabel>{formatMetric(totals, metric)}</FooterLabel></NumberCell> : null),
        });

        const columns = isPerformance
            ? [
                nameColumn,
                statusColumn,
                clicksPerDayColumn,
                numberColumn('impressions', t['metric-impressions']),
                numberColumn('clicks', t['metric-clicks']),
                numberColumn('ctr', t['metric-ctr']),
                numberColumn('revenue', t['metric-revenue']),
                optionColumn,
            ]
            : [enabledColumn, statusColumn, nameColumn, scheduleColumn, usedInColumn, updatedColumn, optionColumn];

        if (visible.length === 0) {
            const text = query.trim()
                ? t.listNoResultsText.replace('__query__', query.trim())
                : t.listNoStatusText.replace('__status__', status ? t[`status-${status}`].toLowerCase() : '');
            return <NoDataWrap><NoDataBox text={text} /></NoDataWrap>;
        }

        return (
            <Grid
                container
                spacing={1}
                data-automationtestid='list'
            >
                <Box>
                    <DataTable
                        // Each view is its own set of columns; start the table afresh rather than carry sizes over.
                        key={view}
                        data={visible}
                        columns={columns}
                        enableSorting={true}
                        enableGlobalFilter={false}
                        enableColumnFilters={true}
                        enableColumnResizing={true}
                        enableTableFooter={showTotals}
                        state={{ ...tableState, sorting: tableSorting }}
                        getRowId={(row: Banner) => String(row.id)}
                        tooltipTranslations={translations.application!.dataTable}
                        getTableState={
                            async (activeId, pagination, nextSorting) =>
                                await appDispatch(setTableStateAction(activeId, pagination, nextSorting))
                        }
                        onTableEvent={(_event) => {
                            appDispatch(trackUserflowEventAction(_event.type, _event.attributes));
                        }}
                    />
                </Box>
            </Grid>
        );
    };

export default BannersList;
