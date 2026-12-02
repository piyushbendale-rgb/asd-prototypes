import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc';
import { Box } from '@mui/material';
import { Badge } from '@/models/Badge';
import React, { useState } from 'react';
import useColumnSize from '@/hooks/useColumnSize';
import { tableLayout } from '@/store/app-config/slice';
import { openSnackbarAction } from '@/store/snackbar/action';
import DataTable from '@/components/ui/common/data-table/Index';
import { ProcessedError } from '@/store/responseHandling/action';
import Switch from '@/components/ui/common/elements/input/Switch';
import { trackUserflowEventAction } from '@/store/user-flow/action';
import DataTableHeader from '@/components/ui/common/data-table/DataTableHeader';
import MenuAction from '@/components/ui/pages/visual-promotions/badges/MenuAction';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import DataTableActionCell from '@/components/ui/common/data-table/DataTableActionCell';
import { Container } from '@/components/ui/pages/visual-promotions/badges/styles/BadgesList.style';
import { getBadgesAction, reorderBadgeAction, setCurrentBadgeAction, setTableStateAction, updateBadgeAction, setFormAction } from '@/store/badges/action';

dayjs.extend(utc);

const BadgesList: React.FC<
    {
        badges: Badge[]
        location: string;
    }
> = (
    {
        badges,
        location,
    }
) => {
        const appDispatch = useAppDispatch();
        const { translations } = useTranslation();
        const { tableState, templates } = useAppSelector((state: RootState) => state.badgesState);
        const [loadingIds, setLoadingIds] = useState<Set<number>>(new Set());
        const getColumnSize = useColumnSize(tableLayout.STATUS_CELL_WIDTH + tableLayout.OPTION_CELL_WIDTH + 60);

        const handleChange = async (
            event: React.ChangeEvent<HTMLInputElement>,
            row: Badge,
        ): Promise<void> => {
            const { id = 0 } = row;
            setLoadingIds(prevLoadingIds => new Set<number>(prevLoadingIds).add(id));
            try {
                await appDispatch(updateBadgeAction({
                    ...row,
                    enabled: event.target.checked
                }));
            } catch (error) {
                const { errorStringSet } = error as ProcessedError;
                appDispatch(openSnackbarAction('error', errorStringSet));
                appDispatch(getBadgesAction());
            } finally {
                setLoadingIds(prevLoadingIds => {
                    const newLoadingIds = new Set<number>(prevLoadingIds);
                    newLoadingIds.delete(id);
                    return newLoadingIds;
                });
            }
        };
        const columns = [
            {
                accessorKey: 'name',
                header: translations.badges!.listColumnBadgeName,
                Header: <DataTableHeader text={translations.badges!.listColumnBadgeName} />,
                size: getColumnSize(0.4),
                minSize: tableLayout.MIN_CELL_WIDTH,
                maxSize: tableLayout.MAX_CELL_WIDTH,
                Cell: ({ row, renderedCellValue }: { row: { original: Badge }, renderedCellValue: React.ReactNode }) => {
                    return (
                        <DataTableActionCell
                            onClick={() => {
                                appDispatch(setCurrentBadgeAction(row.original));
                                appDispatch(setFormAction({ type: 'OPEN_EDIT_FORM' }));
                            }}>
                            {renderedCellValue}
                        </DataTableActionCell>
                    );
                },
            },
            {
                accessorKey: 'templateId',
                accessorFn: (row: { templateId: number }) => templates?.find(t => t.id === row.templateId)?.name ?? '',
                header: translations.badges!.listColumnBadgeStyle,
                Header: <DataTableHeader text={translations.badges!.listColumnBadgeStyle} />,
                size: getColumnSize(0.3),
                minSize: tableLayout.MIN_CELL_WIDTH,
                maxSize: tableLayout.MAX_CELL_WIDTH,
            },
            {
                accessorKey: 'updatedAt',
                accessorFn: (row: Badge) => dayjs(row.updatedAt).local().format('MM/DD/YYYY') ?? '',
                header: translations.badges!.listColumnLastUpdated,
                Header: <DataTableHeader text={translations.badges!.listColumnLastUpdated} />,
                size: getColumnSize(0.3),
                minSize: tableLayout.MIN_CELL_WIDTH,
                maxSize: tableLayout.MAX_CELL_WIDTH,
            },
            {
                accessorKey: 'active',
                header: translations.badges!.listColumnStatusLabel,
                size: tableLayout.STATUS_CELL_WIDTH,
                Cell: ({ row }: { row: { original: Badge } }) => (
                    <Switch
                        checked={row.original.enabled}
                        label={row.original.enabled
                            ? translations.badges!.badgesListStatusEnabled
                            : translations.badges!.badgesListStatusDisabled}
                        onChange={event => handleChange(event, row.original)}
                        disabled={loadingIds.has(row?.original.id ?? 0)}
                        isLoading={loadingIds.has(row?.original.id ?? 0)}
                    />
                ),
            },
            {
                accessorKey: 'options',
                header: translations.badges!.listColumnOptionsLabel,
                size: tableLayout.OPTION_CELL_WIDTH,
                Cell: ({ row }: { row: { original: Badge } }) => {
                    const badgeId = row?.original?.id ?? 0;
                    return <MenuAction badgeId={badgeId} />;
                }
            },
        ];

        const handleReorderBadges = async (data: Badge[]) => {
            try {
                await appDispatch(reorderBadgeAction(data, location));
            } catch (error) {
                await appDispatch(getBadgesAction());
            }
        };

        return (
            <Box>
                <Container data-automationtestid={'list'}>
                    <DataTable
                        data={badges}
                        enableRowOrdering
                        enableColumnResizing
                        enableSorting={false}
                        enablePagination={false}
                        columns={columns}
                        tooltipTranslations={translations.application!.dataTable}
                        getReorderRowData={handleReorderBadges}
                        getTableState={
                            (activeId) =>
                                appDispatch(setTableStateAction(activeId))
                        }
                        state={tableState}
                        getRowId={(row: Badge) => row.id.toString()}
                        onTableEvent={(_event) => {
                            appDispatch(trackUserflowEventAction(_event.type, _event.attributes));
                        }}
                    />
                </Container>
            </Box>
        );
    };

export default BadgesList;
