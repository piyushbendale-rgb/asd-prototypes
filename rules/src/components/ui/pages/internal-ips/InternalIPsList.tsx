import React from 'react';
import useColumnSize from '@/hooks/useColumnSize';
import { InternalIps } from '@/models/InternalIps';
import { tableLayout } from '@/store/app-config/slice';
import Box from '@/components/ui/common/elements/layout/Box';
import DataTable from '@/components/ui/common/data-table/Index';
import { trackUserflowEventAction } from '@/store/user-flow/action';
import MenuAction from '@/components/ui/pages/internal-ips/MenuAction';
import DataTableHeader from '@/components/ui/common/data-table/DataTableHeader';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import { Grid } from '@/components/ui/pages/internal-ips/styles/InternalIPsList.style';
import DataTableActionCell from '@/components/ui/common/data-table/DataTableActionCell';
import { setTableStateAction, setFormAction, setCurrentInternalIPAction } from '@/store/internal-ips/action';

const InternalIPsList: React.FC<{}> = () => {
    const { internalIPs, tableState } = useAppSelector((state: RootState) => state.internalIPsState);
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const getColumnSize = useColumnSize(tableLayout.STATUS_CELL_WIDTH + tableLayout.OPTION_CELL_WIDTH);

    const columns = [
        {
            accessorKey: 'start',
            header: translations.internalIPs!.internalIPsListStartLabel,
            Header: <DataTableHeader text={translations.internalIPs!.internalIPsListStartLabel} />,
            size: getColumnSize(0.30),
            minSize: tableLayout.MIN_CELL_WIDTH,
            maxSize: tableLayout.MAX_CELL_WIDTH,
            sortingFn: 'SortIpAddress',
            Cell: ({ row, renderedCellValue }: { row: { original: InternalIps }, renderedCellValue: React.ReactNode }) => {
                return (
                    <DataTableActionCell
                        onClick={() => {
                            appDispatch(setCurrentInternalIPAction(row.original));
                            appDispatch(setFormAction({ type: 'OPEN_EDIT_FORM' }));
                        }}>
                        {renderedCellValue}
                    </DataTableActionCell>
                );
            },
        },
        {
            accessorKey: 'end',
            header: translations.internalIPs!.internalIPsListEndLabel,
            Header: <DataTableHeader text={translations.internalIPs!.internalIPsListEndLabel} />,
            size: getColumnSize(0.30),
            minSize: tableLayout.MIN_CELL_WIDTH,
            maxSize: tableLayout.MAX_CELL_WIDTH,
            sortingFn: 'SortIpAddress',
            Cell: ({ row, renderedCellValue }: { row: { original: InternalIps }, renderedCellValue: React.ReactNode }) => {
                return (
                    <DataTableActionCell
                        onClick={() => {
                            appDispatch(setCurrentInternalIPAction(row.original));
                            appDispatch(setFormAction({ type: 'OPEN_EDIT_FORM' }));
                        }}>
                        {renderedCellValue || '-'}
                    </DataTableActionCell>
                );
            },
        },
        {
            accessorKey: 'description',
            header: translations.internalIPs!.internalIPsListDescriptionLabel,
            Header: <DataTableHeader text={translations.internalIPs!.internalIPsListDescriptionLabel} />,
            size: getColumnSize(0.50),
            minSize: tableLayout.MIN_CELL_WIDTH,
            maxSize: tableLayout.MAX_CELL_WIDTH,
            sortingFn: 'SortLexicographically',
            Cell: ({ row, renderedCellValue }: { row: { original: InternalIps }, renderedCellValue: React.ReactNode }) => {
                return (
                    <DataTableActionCell
                        onClick={() => {
                            appDispatch(setCurrentInternalIPAction(row.original));
                            appDispatch(setFormAction({ type: 'OPEN_EDIT_FORM' }));
                        }}>
                        {renderedCellValue || '-'}
                    </DataTableActionCell>
                );
            },
        },

        {
            accessorKey: 'option',
            header: translations.internalIPs!.internalIPsListOptionLabel,
            size: tableLayout.OPTION_CELL_WIDTH,
            minSize: tableLayout.MIN_CELL_WIDTH,
            enableSorting: false,
            Cell: ({ row }: { row: { original: InternalIps } }) => {
                const internalIPId = row?.original?.id ?? '';
                return <MenuAction internalIPId={internalIPId} />;
            },
        },
    ];

    return (
        <Grid
            container
            spacing={1}
            data-automationtestid='list'
        >
            <Box>
                <DataTable
                    columns={columns}
                    data={internalIPs}
                    enableSorting={true}
                    enableGlobalFilter={true}
                    enableColumnResizing={true}
                    state={tableState}
                    getTableState={
                        async (activeId, pagination, sorting) =>
                            await appDispatch(setTableStateAction(activeId, pagination, sorting))
                    }
                    searchPlaceholder={translations.internalIPs!.searchPlaceholder}
                    tooltipTranslations={translations.application!.dataTable}
                    onTableEvent={(_event) => {
                        appDispatch(trackUserflowEventAction(_event.type, _event.attributes));
                    }}
                />
            </Box>
        </Grid>
    );
};

export default InternalIPsList;
