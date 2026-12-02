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
import { Banner, BannerContentType, BannerStatsMetric, BannerStatus } from '@/models/Banner';
import { setTableStateAction, updateBannerAction } from '@/store/banners/action';
import MenuAction from '@/components/ui/pages/visual-promotions/banners/MenuAction';
import MetricHeader from '@/components/ui/pages/visual-promotions/banners/MetricHeader';
import PerformanceCell from '@/components/ui/pages/visual-promotions/banners/PerformanceCell';
import BannerThumbnail from '@/components/ui/pages/visual-promotions/banners/BannerThumbnail';
import useOpenBanner from '@/components/ui/pages/visual-promotions/banners/useOpenBanner';
import { formatSchedule, getBannerStatus, matchesQuery, metricValue, usedInLabel } from '@/components/ui/pages/visual-promotions/banners/helpers';
import { BannerCell, Grid, MobileMark, NameBlock, NoDataWrap, NameRow, ScheduleAlways, StatusChip, TypeCell, UsedInList, UsedInText } from '@/components/ui/pages/visual-promotions/banners/styles/BannersList.style';

const TYPE_ICONS: Record<BannerContentType, keyof typeof Icons> = {
    image: 'Image',
    html: 'CodeOutlined',
    video: 'PlayCircleOutlineOutlined',
};

// The Enabled column holds only the toggle.
const TOGGLE_CELL_WIDTH = 72;

// Fixed widths for everything but Banner, which takes the rest (at least BANNER_MIN_WIDTH), so the table fits a 13-inch
// laptop (1280px) without scrolling sideways. No Last Updated column (decided 2026-12-02): it made room for Performance.
const COLUMN_WIDTHS = {
    enabled: TOGGLE_CELL_WIDTH,
    status: 126,
    startAt: 160,
    campaigns: 124,
    // Value, sparkline and change on one line, and the metric dropdown in the header.
    performance: 236,
};
const BANNER_MIN_WIDTH = 220;

// query: the page's search (PageContent), matched against the name and the campaigns using the banner.
// status: the page's status dropdown (null = all).
// metric / onMetricChange: what the Performance column shows and sorts by (its header dropdown).
const BannersList: React.FC<
    {
        query: string;
        status: BannerStatus | null;
        metric: BannerStatsMetric;
        onMetricChange: (_metric: BannerStatsMetric) => void;
    }
> = (
    {
        query,
        status,
        metric,
        onMetricChange
    }
) => {
        const appDispatch = useAppDispatch();
        const { translations } = useTranslation();
        const t = translations.banners!;
        const { banners, tableState, stats, statsLoading } = useAppSelector((state: RootState) => state.bannersState);
        const [loadingIds, setLoadingIds] = useState<Set<number>>(new Set());
        const getColumnSize = useColumnSize(tableLayout.OPTION_CELL_WIDTH);
        const openBanner = useOpenBanner();
        // Memoized: the console table treats a new data array as new data and re-renders forever.
        const visible = useMemo(
            () => banners.filter((banner: Banner) => matchesQuery(banner, query) && (!status || getBannerStatus(banner) === status)),
            [banners, query, status]
        );

        const fixedWidth = Object.values(COLUMN_WIDTHS).reduce((total, width) => total + width, 0);
        const bannerWidth = Math.max(BANNER_MIN_WIDTH, getColumnSize(1, fixedWidth));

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

        const columns = [
            {
                accessorKey: 'enabled',
                // No header text and no label beside the toggle: the Status label already says Disabled. The header name
                // stays for screen readers and column menus; each switch is named after its banner.
                header: t.listColumnEnabledLabel,
                Header: () => <></>,
                size: COLUMN_WIDTHS.enabled,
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
            },
            {
                accessorKey: 'status',
                accessorFn: (row: Banner) => t[`status-${getBannerStatus(row)}`],
                header: t.listColumnStatusLabel,
                Header: <DataTableHeader text={t.listColumnStatusLabel} />,
                size: COLUMN_WIDTHS.status,
                minSize: tableLayout.MIN_CELL_WIDTH,
                maxSize: tableLayout.MAX_CELL_WIDTH,
                // Filtered by the Status dropdown above the table instead.
                enableColumnFilter: false,
                Cell: ({ row }: { row: MRT_Row<Banner> }) => {
                    const rowStatus = getBannerStatus(row.original);
                    return <StatusChip size='small' status={rowStatus} label={t[`status-${rowStatus}`]} data-automationtestid='banner-status' />;
                },
            },
            {
                accessorKey: 'name',
                header: t.listColumnBannerLabel,
                Header: <DataTableHeader text={t.listColumnBannerLabel} />,
                size: bannerWidth,
                minSize: BANNER_MIN_WIDTH,
                maxSize: tableLayout.MAX_CELL_WIDTH,
                sortingFn: 'SortLexicographically',
                enableColumnFilter: false,
                // Name, then the type (icon + label) and the mobile mark on a second line: Type is no longer a column.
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
                                    {row.original.mobile &&
                                        <Tooltip title={t.listMobileVariantTooltip} placement='top'>
                                            <MobileMark aria-label={t.listMobileVariantTooltip} tabIndex={0}>
                                                <Icons.SmartphoneOutlined />
                                            </MobileMark>
                                        </Tooltip>
                                    }
                                </TypeCell>
                            </NameBlock>
                        </BannerCell>
                    );
                },
            },
            {
                accessorKey: 'startAt',
                accessorFn: (row: Banner) => formatSchedule(row, translations),
                sortingFn: 'SortDateRange',
                header: t.listColumnScheduleLabel,
                Header: <DataTableHeader text={t.listColumnScheduleLabel} />,
                // No column filter (decided 2026-12-02): sorting is enough.
                enableColumnFilter: false,
                size: COLUMN_WIDTHS.startAt,
                minSize: tableLayout.MIN_CELL_WIDTH,
                maxSize: tableLayout.MAX_CELL_WIDTH,
                Cell: ({ row, renderedCellValue }: { row: MRT_Row<Banner>, renderedCellValue: ReactNode }) => (
                    !row.original.startAt && !row.original.endAt
                        ? <ScheduleAlways>{renderedCellValue}</ScheduleAlways>
                        : <>{renderedCellValue}</>
                ),
            },
            {
                accessorKey: 'campaigns',
                accessorFn: (row: Banner) => usedInLabel(row.campaigns.length, translations),
                sortingFn: (rowA: { original: Banner }, rowB: { original: Banner }) => rowA.original.campaigns.length - rowB.original.campaigns.length,
                header: t.listColumnUsedInLabel,
                Header: <DataTableHeader text={t.listColumnUsedInLabel} />,
                size: COLUMN_WIDTHS.campaigns,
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
            },
            {
                // One column for the chosen metric (header dropdown), over the toolbar's period. Sorted by that metric,
                // highest first; banners with no numbers sort last. Clicking a cell opens the banner's Performance drawer.
                accessorKey: 'performance',
                accessorFn: (row: Banner) => {
                    const rowStats = stats?.[row.id];
                    return rowStats && rowStats.impressions > 0 ? metricValue(rowStats, metric) ?? -1 : -1;
                },
                header: t.listColumnPerformanceLabel,
                Header: () => <MetricHeader value={metric} onChange={onMetricChange} />,
                size: COLUMN_WIDTHS.performance,
                minSize: COLUMN_WIDTHS.performance,
                sortDescFirst: true,
                enableColumnFilter: false,
                Cell: ({ row }: { row: MRT_Row<Banner> }) => (
                    statsLoading
                        ? <Skeleton variant='text' width={150} />
                        : <PerformanceCell banner={row.original} stats={stats?.[row.original.id] ?? null} metric={metric} failed={!stats} />
                ),
            },
            {
                accessorKey: 'option',
                header: t.listColumnOptionsLabel,
                size: tableLayout.OPTION_CELL_WIDTH,
                minSize: tableLayout.MIN_CELL_WIDTH,
                enableSorting: false,
                enableColumnFilter: false,
                Cell: ({ row }: { row: MRT_Row<Banner> }) => <MenuAction bannerId={row.original.id} />,
            },
        ];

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
                        data={visible}
                        columns={columns}
                        enableSorting={true}
                        enableGlobalFilter={false}
                        enableColumnFilters={true}
                        enableColumnResizing={true}
                        state={tableState}
                        getRowId={(row: Banner) => String(row.id)}
                        tooltipTranslations={translations.application!.dataTable}
                        getTableState={
                            async (activeId, pagination, sorting) =>
                                await appDispatch(setTableStateAction(activeId, pagination, sorting))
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
