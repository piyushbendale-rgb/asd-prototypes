import React from 'react';
import useColumnSize from '@/hooks/useColumnSize';
import { tableLayout } from '@/store/app-config/slice';
import Box from '@/components/ui/common/elements/layout/Box';
import { BackgroundFilter } from '@/models/BackgroundFilter';
import DataTable from '@/components/ui/common/data-table/Index';
import { trackUserflowEventAction } from '@/store/user-flow/action';
import DataTableHeader from '@/components/ui/common/data-table/DataTableHeader';
import DataTableActionCell from '@/components/ui/common/data-table/DataTableActionCell';
import { RootState, useAppSelector, useTranslation, useAppDispatch, useFields } from '@/store';
import { setCurrentBackgroundFilterAction, setFormAction, setTableStateAction } from '@/store/background-filter/action';
import MenuAction from '@/components/ui/pages/search-optimizations/background-configurations/background-filters/MenuAction';
import { Grid } from '@/components/ui/pages/search-optimizations/background-configurations/background-filters/styles/FilterList.style';

const BackgroundFilterList = () => {
    const { backgroundFilters, tableState } = useAppSelector((state: RootState) => state.backgroundFiltersState);
    const { fieldMapByKeyId } = useFields();
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const getColumnSize = useColumnSize(tableLayout.OPTION_CELL_WIDTH);

    const columns = [
        {
            accessorKey: 'term',
            header: translations.backgroundConfigurations!.filterListSearchLabel,
            Header: <DataTableHeader text={translations.backgroundConfigurations!.filterListSearchLabel} />,
            size: getColumnSize(0.41),
            minSize: tableLayout.MIN_CELL_WIDTH,
            maxSize: tableLayout.MAX_CELL_WIDTH,
            sortingFn: 'SortLexicographically',
            Cell: ({ row, renderedCellValue }: { row: { original: BackgroundFilter }, renderedCellValue: React.ReactNode }) => {
                return (
                    <DataTableActionCell
                        onClick={() => {
                            appDispatch(setCurrentBackgroundFilterAction(row.original));
                            appDispatch(setFormAction({ type: 'OPEN_EDIT_FORM' }));
                        }}>
                        {renderedCellValue}
                    </DataTableActionCell>
                );
            },
        },
        {
            accessorKey: 'filterFields',
            accessorFn: (row: { filterFields: { id?: number; fieldId: number; fieldValues: string[]; }[]; }) => {
                return row.filterFields
                    .map(
                        (field: { id?: number; fieldId: number; fieldValues: string[] }) => {
                            const fieldName = fieldMapByKeyId?.[field.fieldId]?.name;
                            const fieldValues = field.fieldValues.join(', ');
                            return `${fieldName} = "${fieldValues}"`;
                        }
                    )
                    .join('\n');
            },
            header: translations.backgroundConfigurations!.filterListFieldsLabel,
            Header: <DataTableHeader text={translations.backgroundConfigurations!.filterListFieldsLabel} />,
            size: getColumnSize(0.41),
            minSize: tableLayout.MIN_CELL_WIDTH,
            maxSize: tableLayout.MAX_CELL_WIDTH,
            sortingFn: 'SortLexicographically',
            Cell: ({ renderedCellValue }: { renderedCellValue: React.ReactNode }) => {
                return <div style={{ whiteSpace: 'pre-wrap' }}>{renderedCellValue}</div>;
            },
        },
        {
            accessorKey: 'removeTermFromSearch',
            header: translations.backgroundConfigurations!.filterListRemoveTermLabel,
            Header: <DataTableHeader text={translations.backgroundConfigurations!.filterListRemoveTermLabel} />,
            size: getColumnSize(0.17),
            minSize: tableLayout.MIN_CELL_WIDTH,
            maxSize: tableLayout.MAX_CELL_WIDTH,
            enableSorting: false,
            Cell: ({ row }: { row: { original: BackgroundFilter } }) => {
                const removeTermFromSearch = row?.original?.removeTermFromSearch
                    ? translations.backgroundConfigurations!.filterListRemoveTermYesText
                    : translations.backgroundConfigurations!.filterListRemoveTermNoText;
                return <div>{removeTermFromSearch}</div>;
            }
        },
        {
            accessorKey: 'option',
            header: translations.backgroundConfigurations!.listSearchOptionsLabel,
            size: tableLayout.OPTION_CELL_WIDTH,
            minSize: tableLayout.MIN_CELL_WIDTH,
            enableSorting: false,
            Cell: ({ row }: { row: { original: BackgroundFilter } }) => {
                const backGroundFilterId = row?.original?.id ?? 0;
                return <MenuAction filterId={backGroundFilterId} />;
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
                    data={backgroundFilters}
                    enableSorting={true}
                    enableGlobalFilter={true}
                    enableColumnResizing={true}
                    state={tableState}
                    getTableState={
                        async (activeId, pagination, sorting) =>
                            await appDispatch(setTableStateAction(activeId, pagination, sorting))
                    }
                    searchPlaceholder={translations.backgroundConfigurations!.searchPlaceholder}
                    tooltipTranslations={translations.application!.dataTable}
                    onTableEvent={(_event) => {
                        appDispatch(trackUserflowEventAction(_event.type, _event.attributes));
                    }}
                />
            </Box>
        </Grid>
    );
};

export default BackgroundFilterList;
