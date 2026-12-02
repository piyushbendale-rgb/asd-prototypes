import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc';
import { useRouter } from 'next/router';
import timezone from 'dayjs/plugin/timezone';
import { MRT_Cell } from 'material-react-table';
import React, { ReactNode, useMemo } from 'react';
import useColumnSize from '@/hooks/useColumnSize';
import { dateCompare, dateDiff } from '@/utils/date';
import Box from '@/components/ui/common/elements/layout/Box';
import { MigratedResource } from '@/models/MigratedResource';
import DataTable from '@/components/ui/common/data-table/Index';
import { appLayout, tableLayout } from '@/store/app-config/slice';
import { trackUserflowEventAction } from '@/store/user-flow/action';
import { MigratedResourceType } from '@/enums/migrated-resource-type';
import DataTableHeader from '@/components/ui/common/data-table/DataTableHeader';
import { getContext } from '@/components/ui/pages/visual-merchandising/campaigns/getContext';
import { RootState, useAppConfig, useAppDispatch, useAppSelector, useFields, useTranslation, useUser } from '@/store';
import { TitleLink, ContentCount, ContextContent, Grid, Tooltip } from '@/components/ui/pages/merchandising-reports/experiments/styles/LegacyExperimentList.style';

dayjs.extend(utc);
dayjs.extend(timezone);

type LegacyExperiment = MigratedResource['data'][number];

const LegacyExperimentList: React.FC<{}> = () => {
    const router = useRouter();
    const currentUser = useUser();
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const { screenSize } = useAppConfig();
    const { resourceIdsByType, resourceMapByTypeAndId } = useAppSelector((state: RootState) => state.migratedResourcesState);
    const CUSTOM_XGA_WIDTH = screenSize.width < appLayout.STANDARD_XGA_WIDTH ? appLayout.STANDARD_XGA_WIDTH : 1200;
    const CUSTOM_FIXED_WIDTH_BELOW_MIN_SCREEN_SIZE = screenSize.width < appLayout.STANDARD_XGA_WIDTH ? 720 : 1120;
    const getColumnSize = useColumnSize(0, CUSTOM_XGA_WIDTH, CUSTOM_FIXED_WIDTH_BELOW_MIN_SCREEN_SIZE);
    const { fields, fieldMapByKeyId } = useFields();

    /* Memoize table data to avoid an unstable reference on every render
     * when mapping ids to entities directly in JSX.
     */
    const experiments = useMemo(
        () => (resourceIdsByType[MigratedResourceType.EXPERIMENT] ?? [])
            .map(id => resourceMapByTypeAndId[MigratedResourceType.EXPERIMENT]?.[id])
            .filter((experiment): experiment is LegacyExperiment => experiment !== undefined),
        [resourceIdsByType, resourceMapByTypeAndId]
    );

    const columns = [
        {
            accessorFn: (row: { id?: number | null, name?: string }) => (row?.name === '' ? row.id : row.name),
            header: translations.experimentsReport!.listColumnExperimentLabel,
            Header: <DataTableHeader text={translations.experimentsReport!.listColumnExperimentLabel} />,
            sortingFn: 'SortLexicographically',
            size: getColumnSize(0.19),
            minSize: tableLayout.MIN_CELL_WIDTH,
            maxSize: tableLayout.MAX_CELL_WIDTH,
            Cell: ({ cell, renderedCellValue }: { cell: MRT_Cell<LegacyExperiment>, renderedCellValue: ReactNode }) => {
                const { id } = cell.row.original;
                return (
                    <TitleLink
                        data-automationtestid='legacy-experiment-drilldown-link'
                        href={{ pathname: 'legacy', query: { id } }}
                        onClick={(e) => {
                            e.preventDefault();
                            router.push({
                                pathname: 'legacy',
                                query: { id },
                            }, undefined, { shallow: true });
                        }}
                        target='_self'
                        showIcon={false}
                    >
                        {renderedCellValue}
                    </TitleLink>
                );
            }
        },
        {
            accessorKey: 'originalResourceName',
            header: translations.experimentsReport!.listColumnCampaignLabel,
            Header: <DataTableHeader text={translations.experimentsReport!.listColumnCampaignLabel} />,
            sortingFn: 'SortLexicographically',
            size: getColumnSize(0.30),
            minSize: tableLayout.MIN_CELL_WIDTH,
            maxSize: tableLayout.MAX_CELL_WIDTH,
        },
        {
            accessorFn: (row: LegacyExperiment) => translations.campaign!['triggerType-' + row.triggerType],
            header: translations.experimentsReport!.listColumnTypeLabel,
            Header: <DataTableHeader text={translations.experimentsReport!.listColumnTypeLabel} />,
            sortingFn: 'SortLexicographically',
            size: getColumnSize(0.12),
            minSize: tableLayout.MIN_CELL_WIDTH,
            maxSize: tableLayout.MAX_CELL_WIDTH,
        },
        {
            accessorFn: (row: LegacyExperiment) => {
                const { triggers, triggerType } = row;
                const asSegment = triggerType !== 'landing-page';
                return getContext(triggers, asSegment, fields, fieldMapByKeyId, triggerType, translations);
            },
            header: translations.experimentsReport!.listColumnContextLabel,
            Header: <DataTableHeader text={translations.experimentsReport!.listColumnContextLabel} />,
            size: getColumnSize(0.10),
            minSize: tableLayout.MIN_CELL_WIDTH,
            maxSize: tableLayout.MAX_CELL_WIDTH,
            sortingFn: (rowA: { original: LegacyExperiment }, rowB: { original: LegacyExperiment }) =>
                rowB.original.triggers.length - rowA.original.triggers.length,
            Cell: ({ cell }: { cell: MRT_Cell<LegacyExperiment> }) => {
                const { triggers, triggerType } = cell.row.original;

                const tooltipContent = (
                    <ContextContent>
                        <div>{translations.experimentsReport!.contextListColumnLabel}</div>
                        {triggers.length > 0 && (
                            <Box>
                                {getContext(
                                    triggers,
                                    triggerType !== 'landing-page',
                                    fields,
                                    fieldMapByKeyId,
                                    triggerType,
                                    translations
                                )}
                            </Box>
                        )}
                    </ContextContent>
                );
                return (
                    <Tooltip disableInteractive title={tooltipContent}>
                        <ContentCount>{triggers.length}</ContentCount>
                    </Tooltip>
                );
            }
        },
        {
            accessorFn: (row: { variations: LegacyExperiment['variations'] }) => row.variations.length,
            header: translations.experimentsReport!.listColumnVariationLabel,
            Header: <DataTableHeader text={translations.experimentsReport!.listColumnVariationLabel} />,
            size: getColumnSize(0.10),
            minSize: tableLayout.MIN_CELL_WIDTH,
            maxSize: tableLayout.MAX_CELL_WIDTH,
        },
        {
            accessorFn: (row: { winner?: LegacyExperiment['winner'], endAt: string, createdAt: string }) => {
                const { winner, endAt, createdAt } = row;
                const isExperimentChosen = winner?.selectionStatus === 'chosen';
                const experimentEndDateIfChosen = dateCompare(winner?.updatedAt, endAt) ? endAt : winner?.updatedAt ?? '';
                const experimentEndDate = isExperimentChosen ? experimentEndDateIfChosen : endAt;
                return ` ${dateDiff(createdAt, experimentEndDate)} ${translations.experimentsReport!.listColumnDurationUnitLabel}`;
            },
            header: translations.experimentsReport!.listColumnDurationLabel,
            size: getColumnSize(0.08),
            minSize: tableLayout.MIN_CELL_WIDTH,
        },
        {
            accessorFn: (row: { winner?: LegacyExperiment['winner'], endAt: string }) => {
                const { winner, endAt } = row;
                const isExperimentChosen = winner?.selectionStatus === 'chosen';
                const experimentEndDateIfChosen = dateCompare(winner?.updatedAt, endAt) ? endAt : winner?.updatedAt ?? '';
                return new Date(isExperimentChosen ? experimentEndDateIfChosen : endAt);
            },
            header: translations.experimentsReport!.listColumnDateEndedLabel,
            size: getColumnSize(0.10),
            minSize: tableLayout.MIN_CELL_WIDTH,
            Cell: ({ cell }: { cell: MRT_Cell<LegacyExperiment> }) => {
                const { winner, endAt } = cell.row.original;
                const isExperimentChosen = winner?.selectionStatus === 'chosen';
                const experimentEndDateIfChosen = dateCompare(winner?.updatedAt, endAt) ? endAt : winner?.updatedAt ?? '';
                const experimentEndDate = isExperimentChosen ? experimentEndDateIfChosen : endAt;

                return (
                    <>
                        {dayjs.utc(experimentEndDate).tz(currentUser?.timezoneIdentifier || dayjs.tz.guess()).format('M/D/YYYY')}
                    </>
                );
            }
        }
    ];

    return (
        <Grid
            container
            spacing={1}
            data-automationtestid='legacy-list'
        >
            <DataTable
                data={experiments}
                columns={columns}
                enableSorting={true}
                enableGlobalFilter={true}
                enableColumnResizing={true}
                positionToolbarAlertBanner='none'
                searchPlaceholder={translations.experimentsReport!.listSearchPlaceholder}
                tooltipTranslations={translations.application!.dataTable}
                onTableEvent={(_event) => {
                    appDispatch(trackUserflowEventAction(_event.type, _event.attributes));
                }}
            />
        </Grid>
    );
};

export default LegacyExperimentList;
