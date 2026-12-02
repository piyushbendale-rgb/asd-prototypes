import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc';
import { useRouter } from 'next/router';
import { ReactNode, useMemo } from 'react';
import { Campaign } from '@/models/Campaign';
import useColumnSize from '@/hooks/useColumnSize';
import Link from '@/components/ui/common/link/Index';
import { CampaignType } from '@/enums/campaigns-type';
import { tableLayout } from '@/store/app-config/slice';
import Box from '@/components/ui/common/elements/layout/Box';
import { CampaignTriggerType } from '@/enums/campaign-editor';
import DataTable from '@/components/ui/common/data-table/Index';
import { trackUserflowEventAction } from '@/store/user-flow/action';
import Button from '@/components/ui/common/elements/input/Button/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';
import useSyncExternalWindowStore from '@/hooks/useSyncExternalWindowStore';
import { setCampaignEditorDialogAction } from '@/store/campaign-editor/action';
import DataTableHeader from '@/components/ui/common/data-table/DataTableHeader';
import { MRT_Cell, MRT_Column, MRT_Row, MRT_RowData } from 'material-react-table';
import MenuAction from '@/components/ui/pages/visual-merchandising/campaigns/MenuAction';
import { setSelectedCampaignsAction, setTableStateAction } from '@/store/campaigns/action';
import { getContext } from '@/components/ui/pages/visual-merchandising/campaigns/getContext';
import AutoSelectWithChip from '@/components/ui/common/data-table/filters/AutoSelectWithChip';
import { RootState, useAppDispatch, useAppSelector, useFields, useTranslation } from '@/store';
import { getConfigurations } from '@/components/ui/pages/visual-merchandising/campaigns/getConfigurations';
import { CampaignActive, ConfigListBox, ConfigurationButton, ContentCount, ContextContent, Grid, ExperimentsBox, Tooltip, TitleLink } from '@/components/ui/pages/visual-merchandising/campaigns/styles/CampaignList.style';

dayjs.extend(utc);

const getStatus = (
    {
        campaignsMap,
        startAt,
        globalCampaigns,
        endAt,
        currentCampaignId,
    }: {
        campaignsMap: { [id: number]: Campaign },
        globalCampaigns: Array<number>,
        startAt: string | null,
        endAt: string | null,
        currentCampaignId: number,
    }
) => {
    const now = dayjs.utc();
    const start = startAt ? dayjs.utc(startAt) : null;
    const end = endAt ? dayjs.utc(endAt) : null;

    const isPending = !!start && start.isAfter(now);
    const isExpired = !!end && end.isBefore(now);
    const isActive = (!start || start.isSameOrBefore(now)) && (!end || end.isSameOrAfter(now));

    const activeDateRangeCampaign = globalCampaigns.some((campaignId) => {
        if (campaignId === currentCampaignId) return false;

        const campaign = campaignsMap[campaignId];

        const campaignStart = campaign.startAt ? dayjs.utc(campaign.startAt) : null;
        const campaignEnd = campaign.endAt ? dayjs.utc(campaign.endAt) : null;

        return (
            (!campaignStart || campaignStart.isSameOrBefore(now))
            && (!campaignEnd || campaignEnd.isSameOrAfter(now))
        );
    });

    const isOverridden = !start && !end && activeDateRangeCampaign;

    return {
        isOverridden,
        isPending,
        isExpired,
        isActive
    };
};

const CampaignList = (
    {
        campaigns,
        type
    }: {
        campaigns: Array<number>,
        type?: CampaignType
    }
) => {
    const { translations } = useTranslation();
    const appDispatch = useAppDispatch();
    const getColumnSize: (_percentage: number) => number = useColumnSize(tableLayout.OPTION_CELL_WIDTH);
    const { fields, fieldMapByKeyId } = useFields();
    const { activeExperimentByCampaignId, experimentMapById } = useAppSelector((state: RootState) => state.experimentsState);
    const { globalCampaigns, tableState } = useAppSelector((state: RootState) => state.campaignsState);
    const campaignsMap = useSyncExternalWindowStore('campaignsMap');
    const router = useRouter();

    /* TODO: Pending Work  
      2. Integrate bulk move API once ready and enable checkboxes everywhere.  
   */

    const columns = [
        {
            accessorKey: 'title',
            header: translations.campaign!.listColumnCampaignLabel,
            Header: <DataTableHeader text={translations.campaign!.listColumnCampaignLabel} />,
            size: type === CampaignType.GLOBAL_CAMPAIGNS
                ? getColumnSize(0.41)
                : getColumnSize(0.31),
            minSize: tableLayout.MIN_CELL_WIDTH,
            maxSize: tableLayout.MAX_CELL_WIDTH,
            filterFn: 'FuzzyMatchNormalized',
            Cell: ({ row, renderedCellValue }: { row: MRT_Row<Campaign>, renderedCellValue: ReactNode }) => {
                const { id } = row.original;
                return (
                    <TitleLink
                        onClick={async () => {
                            await router.push(
                                `/visual-merchandising/campaigns?edit=${id}&tool-menu=campaign`,
                                undefined,
                                { shallow: true }
                            );
                            appDispatch(setCampaignEditorDialogAction({ type: 'OPEN_EDITOR_DIALOG' }));
                        }}
                    >
                        {renderedCellValue}
                    </TitleLink>
                );
            },
        },
        ...(type === CampaignType.GLOBAL_CAMPAIGNS ? [
            {
                accessorKey: 'enabled',
                accessorFn: (row: { startAt: string | null, endAt: string | null, id?: number | null }) => {
                    const { startAt, endAt, id } = row;
                    const { isOverridden, isPending, isExpired, isActive } = getStatus(
                        {
                            campaignsMap: campaignsMap ?? {},
                            globalCampaigns,
                            startAt,
                            endAt,
                            currentCampaignId: id ?? 0
                        }
                    );
                    let label = translations.campaign!.listCampaignColumnEnabledActive;
                    if (isOverridden) {
                        label = translations.campaign!.listCampaignColumnStatusOverriden;
                    } else if (isActive) {
                        label = translations.campaign!.listCampaignColumnEnabledActive;
                    } else if (isPending) {
                        label = translations.campaign!.listCampaignColumnEnabledPending;
                    } else if (isExpired) {
                        label = translations.campaign!.listCampaignColumnEnabledExpired;
                    }
                    return label;
                },
                filterSelectOptions: [
                    {
                        label: translations.campaign!.listCampaignColumnEnabledActive,
                        value: translations.campaign!.listCampaignColumnEnabledActive
                    },
                    {
                        label: translations.campaign!.listCampaignColumnEnabledPending,
                        value: translations.campaign!.listCampaignColumnEnabledPending
                    },
                    {
                        label: translations.campaign!.listCampaignColumnEnabledExpired,
                        value: translations.campaign!.listCampaignColumnEnabledExpired
                    },
                    {
                        label: translations.campaign!.listCampaignColumnStatusOverriden,
                        value: translations.campaign!.listCampaignColumnStatusOverriden
                    }
                ],
                filterFn: 'arrIncludesSome',
                Filter: ({ column }: { column: MRT_Column<Campaign> }) => {
                    const handleChange = (values: (string | number)[]) => {
                        column.setFilterValue(values);
                    };

                    return (
                        <AutoSelectWithChip
                            column={column}
                            onChange={handleChange}
                            placeholder={translations.campaign!.campaignListFilterGlobalStatusPlaceholder}
                        />
                    );
                },
                header: translations.campaign!.listColumnStatusLabel,
                Header: <DataTableHeader text={translations.campaign!.listColumnStatusLabel} />,
                size: getColumnSize(0.12),
                minSize: tableLayout.MIN_CELL_WIDTH,
                maxSize: tableLayout.MAX_CELL_WIDTH,
                Cell: ({ row, renderedCellValue }: { row: MRT_Row<Campaign>; renderedCellValue: ReactNode }) => {
                    const { startAt, endAt, id } = row.original;
                    const { isOverridden, isExpired } = getStatus(
                        {
                            campaignsMap: campaignsMap ?? {},
                            globalCampaigns,
                            startAt,
                            endAt,
                            currentCampaignId: id ?? 0
                        }
                    );
                    return (
                        <CampaignActive isExpired={isExpired} isOverridden={isOverridden}>
                            {renderedCellValue}
                        </CampaignActive>
                    );
                },
            },
        ] : []),
        ...(type !== CampaignType.GLOBAL_CAMPAIGNS ? [
            {
                accessorKey: 'triggerType',
                accessorFn: (row: { triggerType: string | null }) => translations.campaign!['triggerType-' + row.triggerType],
                header: translations.campaign!.listColumnTypeLabel,
                Header: <DataTableHeader text={translations.campaign!.listColumnTypeLabel} />,
                sortingFn: 'SortLexicographically',
                filterSelectOptions: Object.values(CampaignTriggerType)
                    .map((triggerType) => {
                        const label = translations.campaign!['triggerType-' + triggerType];
                        return { label, value: label };
                    })
                    .filter((triggerType) => !!triggerType.value?.trim()),
                filterFn: 'ArrIncludesExact',
                Filter: ({ column }: { column: MRT_Column<Campaign> }) => {
                    const handleChange = (values: (string | number)[]) => {
                        column.setFilterValue(values);
                    };

                    return (
                        <AutoSelectWithChip
                            column={column}
                            onChange={handleChange}
                            placeholder={translations.campaign!.campaignListFilterTriggerTypePlaceholder}
                        />
                    );
                },
                size: getColumnSize(0.10),
                minSize: tableLayout.MIN_CELL_WIDTH,
                maxSize: tableLayout.MAX_CELL_WIDTH,
            },
        ] : []),
        ...(type !== CampaignType.GLOBAL_CAMPAIGNS ? [
            {
                accessorKey: 'context',
                accessorFn: (row: { triggers: any; triggerType: any; }) => {
                    const { triggers, triggerType } = row;
                    const asSegment = triggerType !== 'landing-page';
                    return getContext(triggers, asSegment, fields, fieldMapByKeyId, triggerType, translations);
                },
                header: translations.campaign!.listColumnContextLabel,
                Header: <DataTableHeader text={translations.campaign!.listColumnContextLabel} />,
                size: getColumnSize(0.10),
                minSize: tableLayout.MIN_CELL_WIDTH,
                maxSize: tableLayout.MAX_CELL_WIDTH,
                filterVariant: 'range' as 'range',
                filterFn: (row: { original: { triggers: string | any[]; }; }, columnId: any, filterValues: string | any[]) => {
                    if (!Array.isArray(filterValues) || filterValues.length === 0) {
                        return true;
                    }

                    const { triggers } = row.original;
                    const length = Array.isArray(triggers) ? triggers.length : 0;

                    const parseNum = (val: any): number | null => {
                        const trimmed = typeof val === 'string' ? val.trim() : val;
                        const num = Number(trimmed);
                        return trimmed === '' || trimmed === null || Number.isNaN(num) ? null : num;
                    };
                    const min = parseNum(filterValues[0]);
                    const max = parseNum(filterValues[1]);

                    if (min === null && max === null) return true;

                    const from = min ?? 0;
                    const to = max ?? Infinity;

                    return length >= from && length <= to;
                },
                sortingFn: (rowA: { original: { triggers: string | any[]; }; }, rowB: { original: { triggers: string | any[]; }; }) => {
                    const lengthA = rowA.original.triggers ? rowA.original.triggers.length : 0;
                    const lengthB = rowB.original.triggers ? rowB.original.triggers.length : 0;
                    return lengthA - lengthB;
                },
                Cell: ({ cell }: { cell: MRT_Cell<Campaign> }) => {
                    const { triggers, triggerType } = cell.row.original;
                    const asSegment = triggerType !== 'landing-page';
                    const tooltipContent = <ContextContent>
                        <div>{translations.campaign!.contextListColumnLabel}</div>
                        {triggers.length > 0 && (
                            <Box>
                                {getContext(triggers, asSegment, fields, fieldMapByKeyId, triggerType, translations)}
                            </Box>
                        )}
                    </ContextContent>;

                    return (
                        <Tooltip title={tooltipContent}>
                            <ContentCount>{triggers.length}</ContentCount>
                        </Tooltip>
                    );
                }
            }] : []),
        {
            accessorKey: 'campaignConfiguration',
            header: translations.campaign!.listColumnConfigurationLabel,
            Header: <DataTableHeader text={translations.campaign!.listColumnConfigurationLabel} />,
            size: type === CampaignType.GLOBAL_CAMPAIGNS ? getColumnSize(0.17) : getColumnSize(0.19),
            minSize: 216,
            maxSize: tableLayout.MAX_CELL_WIDTH,
            filterSelectOptions: [
                {
                    label: translations.campaign!.campaignListFilterPersonalization,
                    value: 'PERSONALIZATION',
                },
                {
                    label: translations.campaign!.campaignListFilterFilters,
                    value: 'FILTERS',
                },
                {
                    label: translations.campaign!.campaignListFilterPinning,
                    value: 'PINNING',
                },
                {
                    label: translations.campaign!.campaignListFilterBanners,
                    value: 'BANNERS',
                },
                {
                    label: translations.campaign!.campaignListFilterBoosts,
                    value: 'BOOSTS',
                },
                {
                    label: translations.campaign!.campaignListFilterSlots,
                    value: 'SLOTS'
                },
                {
                    label: translations.campaign!.campaignListFilterExperimentRunning,
                    value: 'EXPERIMENT_RUNNING',
                },
                {
                    label: translations.campaign!.campaignListFilterExperimentEnded,
                    value: 'EXPERIMENT_ENDED',
                },
                {
                    label: translations.campaign!.campaignListFilterExperimentDraft,
                    value: 'EXPERIMENT_DRAFT',
                },
            ],
            Filter: ({ column }: { column: MRT_Column<Campaign> }) => {
                const handleChange = (values: (string | number)[]) => {
                    column.setFilterValue(values);
                };

                return (
                    <AutoSelectWithChip
                        column={column}
                        onChange={handleChange}
                        placeholder={translations.campaign!.campaignListFilterCampaignConfigurationPlaceholder}
                    />
                );
            },
            filterFn: (row: MRT_RowData, columnId: any, filterValues: string | any[]) => {
                if (!Array.isArray(filterValues) || filterValues.length === 0) {
                    return true;
                }

                const campaignConfig = getConfigurations(row.original, Object.values(fieldMapByKeyId), translations);
                const id = row.original.id ?? 0;
                const campaignWithExperiments = experimentMapById[activeExperimentByCampaignId[id] ?? null];
                let status: 'DRAFT' | 'RUNNING' | 'ENDED' | '' = '';
                if (campaignWithExperiments) {
                    const { startAt, endAt } = campaignWithExperiments;
                    const now = dayjs.utc();
                    const start = dayjs.utc(startAt);
                    const end = dayjs.utc(endAt);
                    status = 'RUNNING';
                    if (start.isAfter(now)) {
                        status = 'DRAFT';
                    } else if (end.isBefore(now)) {
                        status = 'ENDED';
                    }
                }


                // Match ALL selected filters
                return filterValues.some((filter) => {
                    switch (filter) {
                        case 'PERSONALIZATION':
                            return campaignConfig.personalizedEnabled;
                        case 'FILTERS':
                            return campaignConfig.filtersEnabled;
                        case 'PINNING':
                            return campaignConfig.pinnedEnabled;
                        case 'BANNERS':
                            return campaignConfig.contentsEnabled;
                        case 'BOOSTS':
                            return campaignConfig.boostsEnabled;
                        case 'SLOTS':
                            return campaignConfig.slotsEnabled;
                        case 'EXPERIMENT_RUNNING':
                            return status === 'RUNNING';
                        case 'EXPERIMENT_ENDED':
                            return status === 'ENDED';
                        case 'EXPERIMENT_DRAFT':
                            return status === 'DRAFT';
                        default:
                            return false;
                    }
                });
            },
            enableSorting: false,
            Cell: ({ cell }: { cell: MRT_Cell<Campaign> }) => {
                const campaignConfig = getConfigurations(cell.row.original, Object.values(fieldMapByKeyId), translations);
                const id = cell.row.original.id ?? 0;
                const campaignWithExperiments = experimentMapById[activeExperimentByCampaignId[id] ?? null];

                if (campaignWithExperiments) {
                    const { startAt, endAt } = campaignWithExperiments;
                    let status: 'DRAFT' | 'RUNNING' | 'ENDED' = 'RUNNING';
                    const now = dayjs.utc();
                    const start = dayjs.utc(startAt);
                    const end = dayjs.utc(endAt);

                    if (start.isAfter(now)) {
                        status = 'DRAFT';
                    } else if (end.isBefore(now)) {
                        status = 'ENDED';
                    }

                    return (
                        <ExperimentsBox isInExperimentPeriod={status === 'ENDED'}>
                            <Typography>{translations.campaign![`abExperiment-${status}`]}</Typography>
                            <Link
                                href={(status === 'RUNNING' || status === 'ENDED')
                                    ? `/merchandising-reports/experiments?id=${campaignWithExperiments.id}`
                                    : `/visual-merchandising/campaigns?edit=${campaignWithExperiments.originalResourceId}`}
                                target={status === 'DRAFT' ? '_self' : '_blank'}
                            >
                                <Button size="small">{(status === 'RUNNING' || status === 'ENDED')
                                    ? translations.campaign!.abExperimentSeeResult
                                    : translations.campaign!.abExperimentEditExperiment}</Button>
                            </Link>
                        </ExperimentsBox>
                    );
                }

                return (
                    <ConfigListBox>
                        {
                            type !== CampaignType.GLOBAL_CAMPAIGNS
                            && (
                                <>
                                    <Tooltip disableInteractive title={campaignConfig.personalized}>
                                        <ConfigurationButton
                                            disableRipple
                                            active={campaignConfig.personalizedEnabled}
                                            icon={'Groups'}
                                        />
                                    </Tooltip>
                                    <Tooltip disableInteractive title={campaignConfig.filters}>
                                        <ConfigurationButton
                                            disableRipple
                                            active={campaignConfig.filtersEnabled}
                                            icon={'FilterAlt'}
                                        />
                                    </Tooltip>
                                    <Tooltip disableInteractive title={campaignConfig.pinned}>
                                        <ConfigurationButton
                                            disableRipple
                                            active={campaignConfig.pinnedEnabled}
                                            icon={'PushPin'}
                                        />
                                    </Tooltip>
                                    <Tooltip disableInteractive title={campaignConfig.slots}>
                                        <ConfigurationButton
                                            disableRipple
                                            active={campaignConfig.slotsEnabled}
                                            icon={'MerchandisingSlots'}
                                        />
                                    </Tooltip>
                                </>
                            )
                        }

                        {/* General tooltips */}
                        <Tooltip disableInteractive title={campaignConfig.contents}>
                            <ConfigurationButton
                                disableRipple
                                active={campaignConfig.contentsEnabled}
                                icon={'Flag'}
                            />
                        </Tooltip>
                        <Tooltip disableInteractive title={campaignConfig.boosts}>
                            <ConfigurationButton
                                disableRipple
                                active={campaignConfig.boostsEnabled}
                                icon={'CustomUpVote'}
                            />
                        </Tooltip>
                    </ConfigListBox>
                );
            },
        },
        {
            accessorKey: 'startAt',
            accessorFn: (row: Campaign) => {
                const start = row.startAt
                    ? dayjs(row.startAt).local().format('MM/DD/YYYY')
                    : translations.campaign!.listScheduleNow;
                const end = row.endAt
                    ? dayjs(row.endAt).local().format('MM/DD/YYYY')
                    : translations.campaign!.listScheduleNever;

                return `${start} - ${end}`;
            },
            sortingFn: 'SortDateRange',
            header: translations.campaign!.listColumnScheduleLabel,
            Header: <DataTableHeader text={translations.campaign!.listColumnScheduleLabel} />,
            filterVariant: 'date-range' as 'date-range',
            filterFn: 'DateRangeFilter',
            size: getColumnSize(0.13),
            minSize: tableLayout.MIN_CELL_WIDTH,
            maxSize: tableLayout.MAX_CELL_WIDTH,
            Cell: ({ renderedCellValue }: { renderedCellValue: ReactNode }) => renderedCellValue
        },
        {
            accessorKey: 'updatedAt',
            accessorFn: (row: { updatedAt: string | null; }) => dayjs(row.updatedAt).local(),
            sortingFn: 'SortChronologically',
            filterVariant: 'date-range' as 'date-range',
            filterFn: 'DateFilter',
            header: translations.campaign!.listColumnLastUpdatedLabel,
            Header: <DataTableHeader text={translations.campaign!.listColumnLastUpdatedLabel} />,
            size: getColumnSize(0.12),
            minSize: tableLayout.MIN_CELL_WIDTH,
            Cell: ({ row }: { row: MRT_Row<Campaign> }) => {
                return (
                    <>
                        {dayjs(row.original.updatedAt).local().format('MM/DD/YYYY')}
                    </>
                );
            },
        },
        {
            accessorKey: 'option',
            header: translations.campaign!.listColumnOptionsLabel,
            size: tableLayout.OPTION_CELL_WIDTH,
            minSize: tableLayout.MIN_CELL_WIDTH,
            enableSorting: false,
            enableColumnFilter: false,
            Cell: ({ row }: { row: MRT_Row<Campaign> }) => {
                const campaignId = row.original.id ?? 0;
                return <MenuAction campaignId={campaignId} />;
            },
        },
    ];

    const handleSelectedRowData = (data: MRT_Row<Campaign>[]) => {
        appDispatch(setSelectedCampaignsAction(data.map((row) => row.original.id ?? 0)));
    };

    /* Memoize table data to avoid infinite re-renders.
     * Mapping directly in JSX can cause issues if campaignsMap
     * changes on every render (non-stable reference).
     * using filter here campaignsMap is updated first before selectedFolderCampaigns
     */
    const campaignsTableData = useMemo(
        () => campaigns.map((id) => campaignsMap?.[id]).filter(c => c !== undefined),
        [campaigns, campaignsMap]
    );

    return (
        <Grid
            container
            spacing={1}
            data-automationtestid='list'
        >
            <DataTable
                data={campaignsTableData}
                columns={columns}
                enableSorting={true}
                enableGlobalFilter={true}
                enableColumnResizing={true}
                positionToolbarAlertBanner='none'
                searchPlaceholder={translations.campaign!.listSearchPlaceholder}
                getSelectedRowData={handleSelectedRowData}
                enableRowSelection={true}
                enableColumnFilters={true}
                tooltipTranslations={translations.application!.dataTable}
                state={tableState}
                getTableState={
                    async (activeId, pagination, sorting) =>
                        await appDispatch(setTableStateAction(activeId, pagination, sorting))
                }
                onTableEvent={(_event) => {
                    appDispatch(trackUserflowEventAction(_event.type, _event.attributes));
                }}
            />
        </Grid>
    );
};

export default CampaignList;
