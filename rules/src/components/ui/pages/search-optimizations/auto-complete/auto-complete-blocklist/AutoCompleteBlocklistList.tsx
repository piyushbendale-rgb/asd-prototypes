import React, { useState } from 'react';
import useColumnSize from '@/hooks/useColumnSize';
import { tableLayout } from '@/store/app-config/slice';
import { openSnackbarAction } from '@/store/snackbar/action';
import DataTable from '@/components/ui/common/data-table/Index';
import { ProcessedError } from '@/store/responseHandling/action';
import Switch from '@/components/ui/common/elements/input/Switch';
import { trackUserflowEventAction } from '@/store/user-flow/action';
import { AutoCompleteBlockList } from '@/models/AutoCompleteBlockList';
import DataTableHeader from '@/components/ui/common/data-table/DataTableHeader';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import DataTableActionCell from '@/components/ui/common/data-table/DataTableActionCell';
import MenuAction from '@/components/ui/pages/search-optimizations/auto-complete/auto-complete-blocklist/MenuAction';
import { Grid, Container } from '@/components/ui/pages/search-optimizations/auto-complete/auto-complete-blocklist/styles/AutoCompleteBlocklistList.style';
import { setFormAction, setTableStateAction, setCurrentAutoCompleteBlockListAction, updateAutoCompleteBlockListAction } from '@/store/auto-complete-blocklist/action';

const AutoCompleteBlocklistList: React.FC<{}> = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const [loadingIds, setLoadingIds] = useState<Set<number>>(new Set());
    const getColumnSize = useColumnSize(tableLayout.STATUS_CELL_WIDTH + tableLayout.OPTION_CELL_WIDTH);
    const { tableState, autoCompleteBlockList } = useAppSelector((state: RootState) => state.autoCompleteBlockListState);

    const handleChange = async (
        event: React.ChangeEvent<HTMLInputElement>,
        query: string,
        id: number,
    ): Promise<void> => {
        const enabled = event.target.checked;
        const updatedAutoCompleteBlockList = new AutoCompleteBlockList(query, enabled, id);
        setLoadingIds(prevLoadingIds => new Set<number>(prevLoadingIds).add(id));
        try {
            await appDispatch(updateAutoCompleteBlockListAction(id, updatedAutoCompleteBlockList));
        } catch (error) {
            const { errorStringSet } = error as ProcessedError;
            appDispatch(openSnackbarAction('error', errorStringSet));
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
            accessorKey: 'query',
            header: translations.autoComplete!.autoCompleteListWordLabel,
            Header: <DataTableHeader text={translations.autoComplete!.autoCompleteListWordLabel} />,
            size: getColumnSize(0.98),
            minSize: tableLayout.MIN_CELL_WIDTH,
            maxSize: tableLayout.MAX_CELL_WIDTH,
            sortingFn: 'SortLexicographically',
            Cell: ({ row, renderedCellValue }: { row: { original: AutoCompleteBlockList }, renderedCellValue: React.ReactNode }) => {
                return (
                    <DataTableActionCell
                        onClick={() => {
                            appDispatch(setCurrentAutoCompleteBlockListAction(row.original));
                            appDispatch(setFormAction({ type: 'OPEN_EDIT_FORM' }));
                        }}>
                        {renderedCellValue}
                    </DataTableActionCell>
                );
            },
        },
        {
            accessorKey: 'enabled',
            header: translations.autoComplete!.autoCompleteListStatusLabel,
            size: tableLayout.STATUS_CELL_WIDTH,
            minSize: tableLayout.MIN_CELL_WIDTH,
            Cell: ({ row }: { row: { original: AutoCompleteBlockList } }) => (
                <Switch
                    checked={row.original.enabled}
                    label={row.original.enabled
                        ? translations.autoComplete!.autoCompleteListStatusEnabled
                        : translations.autoComplete!.autoCompleteListStatusDisabled}
                    disabled={loadingIds.has(row?.original.id ?? 0)}
                    isLoading={loadingIds.has(row?.original.id ?? 0)}
                    onChange={event =>
                        handleChange(event, row.original.query, row.original.id ?? 0)
                    }
                />
            ),
        },
        {
            accessorKey: 'option',
            header: translations.autoComplete!.autoCompleteListOptionLabel,
            enableSorting: false,
            size: tableLayout.OPTION_CELL_WIDTH,
            minSize: tableLayout.MIN_CELL_WIDTH,
            Cell: ({ row }: { row: { original: AutoCompleteBlockList } }) => {
                const autoCompleteBlockListId = row.original.id ?? 0;
                return <MenuAction autoCompleteBlockListId={autoCompleteBlockListId} />;
            },
        },
    ];

    return (
        <Grid
            container
            spacing={1}
            data-automationtestid='list'
        >
            <Container>
                <DataTable
                    columns={columns}
                    data={autoCompleteBlockList}
                    enableSorting={true}
                    enablePagination={false}
                    enableGlobalFilter={true}
                    enableColumnResizing={true}
                    state={tableState}
                    searchPlaceholder={translations.autoComplete!.excludeTermsSearchPlaceholder}
                    getTableState={
                        async (activeId, pagination, sorting) =>
                            await appDispatch(setTableStateAction(activeId, pagination, sorting))
                    }
                    tooltipTranslations={translations.application!.dataTable}
                    onTableEvent={(_event) => {
                        appDispatch(trackUserflowEventAction(_event.type, _event.attributes));
                    }}
                />
            </Container>
        </Grid>
    );
};

export default AutoCompleteBlocklistList;
