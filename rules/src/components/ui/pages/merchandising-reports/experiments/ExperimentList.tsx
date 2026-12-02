import { useRouter } from 'next/router';
import React, { ReactNode } from 'react';
import { Experiment } from '@/models/Experiment';
import useColumnSize from '@/hooks/useColumnSize';
import { getWindowItem } from '@/store/windowStore';
import Link from '@/components/ui/common/link/Index';
import { MRT_Cell, MRT_Row } from 'material-react-table';
import Box from '@/components/ui/common/elements/layout/Box';
import DataTable from '@/components/ui/common/data-table/Index';
import { dateCompare, dateDiff, formatDate } from '@/utils/date';
import { appLayout, tableLayout } from '@/store/app-config/slice';
import { trackUserflowEventAction } from '@/store/user-flow/action';
import Typography from '@/components/ui/common/elements/layout/Typography';
import DataTableHeader from '@/components/ui/common/data-table/DataTableHeader';
import { useAppConfig, useAppDispatch, useFields, useTranslation } from '@/store';
import { getContext } from '@/components/ui/pages/visual-merchandising/campaigns/getContext';
import { TitleLink, CampaignContainer, ContentCount, ContextContent, Grid, Tooltip } from '@/components/ui/pages/merchandising-reports/experiments/styles/ExperimentList.style';

const ExperimentList: React.FC<
    {
        experiments: Experiment[]
        type: 'CURRENT' | 'PAST'
    }
> = (
    {
        experiments,
        type
    }
) => {

        const router = useRouter();
        const appDispatch = useAppDispatch();
        const { translations } = useTranslation();
        const { screenSize } = useAppConfig();
        const campaignsMap = getWindowItem('campaignsMap');
        const CUSTOM_XGA_WIDTH = screenSize.width < appLayout.STANDARD_XGA_WIDTH ? appLayout.STANDARD_XGA_WIDTH : 1200;
        const CUSTOM_FIXED_WIDTH_BELOW_MIN_SCREEN_SIZE = screenSize.width < appLayout.STANDARD_XGA_WIDTH ? 720 : 1120;
        const getColumnSize = useColumnSize(0, CUSTOM_XGA_WIDTH, CUSTOM_FIXED_WIDTH_BELOW_MIN_SCREEN_SIZE);
        const { fields, fieldMapByKeyId } = useFields();

        const columns = [
            {
                accessorFn: (row: { id?: number | null, name?: string }) => (row?.name === '' ? row.id : row.name),
                header: translations.experimentsReport!.listColumnExperimentLabel,
                Header: <DataTableHeader text={translations.experimentsReport!.listColumnExperimentLabel} />,
                sortingFn: 'SortLexicographically',
                size: getColumnSize(0.19),
                minSize: tableLayout.MIN_CELL_WIDTH,
                maxSize: tableLayout.MAX_CELL_WIDTH,
                Cell: ({ cell, renderedCellValue }: { cell: MRT_Cell<Experiment>, renderedCellValue: ReactNode }) => {
                    const { id } = cell.row.original;
                    return (
                        <TitleLink
                            href={{ pathname: 'experiments', query: { id } }}
                            onClick={(e) => {
                                e.preventDefault();
                                router.push({
                                    pathname: 'experiments',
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
                Cell: ({ row, renderedCellValue }: { row: MRT_Row<Experiment>, renderedCellValue: ReactNode }) => {
                    const { originalResourceId } = row.original;
                    return (
                        <CampaignContainer>
                            <Box>
                                {renderedCellValue}
                            </Box>
                            <Box>
                                <Link
                                    href={`/visual-merchandising/campaigns?edit=${originalResourceId}`}
                                    target='_blank'
                                    showIcon={true}
                                />
                            </Box>
                        </CampaignContainer>
                    );
                },
            },
            {
                accessorFn: (row: { originalResourceId: number }) => translations.campaign!['triggerType-' + campaignsMap?.[row.originalResourceId].triggerType],
                header: translations.experimentsReport!.listColumnTypeLabel,
                Header: <DataTableHeader text={translations.experimentsReport!.listColumnTypeLabel} />,
                sortingFn: 'SortLexicographically',
                size: getColumnSize(0.12),
                minSize: tableLayout.MIN_CELL_WIDTH,
                maxSize: tableLayout.MAX_CELL_WIDTH,
            },
            {
                accessorFn: (row: { originalResourceId: number; }) => {
                    const { triggers, triggerType } = campaignsMap?.[row.originalResourceId] ?? { triggers: [], triggerType: '' };
                    const asSegment = triggerType !== 'landing-page';
                    return getContext(triggers, asSegment, fields, fieldMapByKeyId, triggerType, translations);
                },
                header: translations.experimentsReport!.listColumnContextLabel,
                Header: <DataTableHeader text={translations.experimentsReport!.listColumnContextLabel} />,
                size: getColumnSize(0.10),
                minSize: tableLayout.MIN_CELL_WIDTH,
                maxSize: tableLayout.MAX_CELL_WIDTH,
                sortingFn: (rowA: { original: { originalResourceId: number }; }, rowB: { original: { originalResourceId: number }; }) => {
                    const triggersA = campaignsMap?.[rowA.original.originalResourceId].triggers ?? [];
                    const triggersB = campaignsMap?.[rowB.original.originalResourceId].triggers ?? [];
                    return triggersB.length - triggersA.length;
                },
                Cell: ({ cell }: { cell: MRT_Cell<Experiment> }) => {
                    const { originalResourceId } = cell.row.original;
                    const { triggers, triggerType } = campaignsMap?.[originalResourceId] ?? { triggers: [], triggerType: '' };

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
                accessorFn: (row: { variations: Experiment['variations'] }) => row.variations.length,
                header: translations.experimentsReport!.listColumnVariationLabel,
                Header: <DataTableHeader text={translations.experimentsReport!.listColumnVariationLabel} />,
                size: getColumnSize(0.10),
                minSize: tableLayout.MIN_CELL_WIDTH,
                maxSize: tableLayout.MAX_CELL_WIDTH,
            },
            ...(type === 'CURRENT' ? [{
                accessorKey: 'createdAt',
                header: translations.experimentsReport!.listColumnDateStartedLabel,
                Header: <DataTableHeader text={translations.experimentsReport!.listColumnDateStartedLabel} />,
                size: getColumnSize(0.08),
                minSize: tableLayout.MIN_CELL_WIDTH,
                Cell: ({ cell }: { cell: MRT_Cell<Experiment> }) => {
                    return (
                        <>
                            {formatDate(cell.row.original.createdAt)}
                        </>
                    );
                },
            }] : []),
            ...(type === 'CURRENT' ? [{
                accessorFn: (row: { winner?: Experiment['winner'], endAt: string }) => {
                    const { winner, endAt } = row;
                    const isExperimentChosen = winner?.selectionStatus === 'chosen';
                    const experimentEndDateIfChosen = dateCompare(winner?.updatedAt, endAt) ? endAt : winner?.updatedAt ?? '';
                    const experimentEndDate = isExperimentChosen ? experimentEndDateIfChosen : endAt;
                    return dateCompare(experimentEndDate, new Date()) ? dateDiff(experimentEndDate) : -1;
                },
                header: translations.experimentsReport!.listColumnTimeLeftLabel,
                Header: <DataTableHeader text={translations.experimentsReport!.listColumnTimeLeftLabel} />,
                size: getColumnSize(0.1),
                minSize: tableLayout.MIN_CELL_WIDTH,
                Cell: ({ cell }: { cell: MRT_Cell<Experiment> }) => {
                    const { winner, endAt, originalResourceId } = cell.row.original;
                    const isExperimentChosen = winner?.selectionStatus === 'chosen';
                    const experimentEndDateIfChosen = dateCompare(winner?.updatedAt, endAt) ? endAt : winner?.updatedAt ?? '';
                    const experimentEndDate = isExperimentChosen ? experimentEndDateIfChosen : endAt;
                    const timeLeft = dateCompare(experimentEndDate, new Date()) ? dateDiff(experimentEndDate) : -1;
                    return (
                        <>{
                            timeLeft !== -1
                                ? translations.experimentsReport!.timeLeftDaysLabel.replace('__daysLeft', String(timeLeft))
                                : <Link
                                    href={`/visual-merchandising/campaigns?edit=${originalResourceId}`}
                                    target='_blank'
                                    showIcon={false}
                                    showUnderline={true}
                                >
                                    {translations.experimentsReport!.timeLeftWinnerLabel}
                                </Link>
                        }
                        </>
                    );
                }
            }] : []),
            ...(type === 'PAST' ? [{
                accessorFn: (row: { winner?: Experiment['winner'], endAt: string, createdAt: string }) => {
                    const { winner, endAt, createdAt } = row;
                    const isExperimentChosen = winner?.selectionStatus === 'chosen';
                    const experimentEndDateIfChosen = dateCompare(winner?.updatedAt, endAt) ? endAt : winner?.updatedAt ?? '';
                    const experimentEndDate = isExperimentChosen ? experimentEndDateIfChosen : endAt;
                    const experimentStartDate = createdAt;
                    return `${dateDiff(experimentStartDate, experimentEndDate)} ${translations.experimentsReport!.listColumnDurationUnitLabel}`;
                },
                header: translations.experimentsReport!.listColumnDurationLabel,
                size: getColumnSize(0.08),
                minSize: tableLayout.MIN_CELL_WIDTH,
            }] : []),
            ...(type === 'PAST' ? [{
                accessorFn: (row: { winner?: Experiment['winner'], endAt: string, createdAt: string }) => {
                    const { winner, endAt } = row;
                    const isExperimentChosen = winner?.selectionStatus === 'chosen';
                    const experimentEndDateIfChosen = dateCompare(winner?.updatedAt, endAt) ? endAt : winner?.updatedAt ?? '';
                    return new Date(isExperimentChosen ? experimentEndDateIfChosen : endAt);
                },
                header: translations.experimentsReport!.listColumnDateEndedLabel,
                size: getColumnSize(0.10),
                minSize: tableLayout.MIN_CELL_WIDTH,
                Cell: ({ cell }: { cell: MRT_Cell<Experiment> }) => {
                    const { winner, endAt } = cell.row.original;
                    const isExperimentChosen = winner?.selectionStatus === 'chosen';
                    const experimentEndDateIfChosen = dateCompare(winner?.updatedAt, endAt) ? endAt : winner?.updatedAt ?? '';
                    const experimentEndDate = isExperimentChosen ? experimentEndDateIfChosen : endAt;

                    return (
                        <>
                            {formatDate(experimentEndDate)}
                        </>
                    );
                }
            }] : [])
        ];

        return (
            <Grid
                container
                spacing={1}
                data-automationtestid='list'
            >
                <Typography>
                    {type === 'CURRENT'
                        ? translations.experimentsReport!.currentCampaignsTabTitle
                        : translations.experimentsReport!.pastCampaignsTabTitle}
                </Typography>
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

export default ExperimentList;
