import React, { useState } from 'react';
import useColumnSize from '@/hooks/useColumnSize';
import { tableLayout } from '@/store/app-config/slice';
import Box from '@/components/ui/common/elements/layout/Box';
import { QueryReplacement } from '@/models/QueryReplacement';
import { openSnackbarAction } from '@/store/snackbar/action';
import DataTable from '@/components/ui/common/data-table/Index';
import { ProcessedError } from '@/store/responseHandling/action';
import Switch from '@/components/ui/common/elements/input/Switch';
import { trackUserflowEventAction } from '@/store/user-flow/action';
import DataTableHeader from '@/components/ui/common/data-table/DataTableHeader';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import DataTableActionCell from '@/components/ui/common/data-table/DataTableActionCell';
import MenuAction from '@/components/ui/pages/search-optimizations/query-replacement/MenuAction';
import { Grid } from '@/components/ui/pages/search-optimizations/query-replacement/styles/QueryReplacementList.style';
import { getQueryReplacementsAction, updateQueryReplacementAction, setTableStateAction, setCurrentQueryReplacementAction, setFormAction } from '@/store/query-replacement/action';

const QueryReplacementList: React.FC<{}> = () => {
    const [loadingIds, setLoadingIds] = useState<Set<number>>(new Set());
    const { queryReplacements, tableState } = useAppSelector((state: RootState) => state.queryReplacementsState);
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const getColumnSize = useColumnSize(tableLayout.STATUS_CELL_WIDTH + tableLayout.OPTION_CELL_WIDTH);

    const handleChange = async (
        event: React.ChangeEvent<HTMLInputElement>,
        row: QueryReplacement,
    ): Promise<void> => {
        const { id = 0 } = row;
        const enabled = event.target.checked;
        const updatedQueryReplacement = new QueryReplacement(row.terms, row.replacement, enabled, row.id);

        setLoadingIds(prevLoadingIds => new Set<number>(prevLoadingIds).add(id));
        try {
            await appDispatch(updateQueryReplacementAction(id, updatedQueryReplacement));
        } catch (error) {
            const { errorStringSet } = error as ProcessedError;
            appDispatch(openSnackbarAction('error', errorStringSet));
            appDispatch(getQueryReplacementsAction());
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
            accessorFn: (row: { terms: Array<string> }) => row.terms.join(', '),
            accessorKey: 'terms',
            header: translations.queryReplacements!.listSearchQueryLabel,
            Header: <DataTableHeader text={translations.queryReplacements!.listSearchQueryLabel} />,
            size: getColumnSize(0.70),
            minSize: tableLayout.MIN_CELL_WIDTH,
            maxSize: tableLayout.MAX_CELL_WIDTH,
            sortingFn: 'SortLexicographically',
            Cell: ({ row, renderedCellValue }: { row: { original: QueryReplacement }, renderedCellValue: React.ReactNode }) => {
                return (
                    <DataTableActionCell
                        onClick={() => {
                            appDispatch(setCurrentQueryReplacementAction(row.original));
                            appDispatch(setFormAction({ type: 'OPEN_EDIT_FORM' }));
                        }}>
                        {renderedCellValue}
                    </DataTableActionCell>
                );
            },
        },
        {
            accessorKey: 'replacement',
            header: translations.queryReplacements!.listSearchReplacementLabel,
            Header: <DataTableHeader text={translations.queryReplacements!.listSearchReplacementLabel} />,
            size: getColumnSize(0.29),
            minSize: tableLayout.MIN_CELL_WIDTH,
            maxSize: tableLayout.MAX_CELL_WIDTH,
            sortingFn: 'SortLexicographically',
            Cell: ({ renderedCellValue }: { renderedCellValue: React.ReactNode }) => <>= &quot;{renderedCellValue}&quot;</>
        },
        {
            accessorKey: 'enabled',
            header: translations.queryReplacements!.listSearchStatusLabel,
            size: tableLayout.STATUS_CELL_WIDTH,
            minSize: tableLayout.MIN_CELL_WIDTH,
            Cell: ({ row }: { row: { original: QueryReplacement } }) => (
                <Switch
                    checked={row.original.enabled}
                    label={row.original.enabled
                        ? translations.queryReplacements!.replacementStatusEnabled
                        : translations.queryReplacements!.replacementStatusDisabled}
                    disabled={loadingIds.has(row?.original.id ?? 0)}
                    isLoading={loadingIds.has(row?.original.id ?? 0)}
                    onChange={event =>
                        handleChange(event, row?.original)
                    }
                />
            ),
        },
        {
            accessorKey: 'option',
            header: translations.queryReplacements!.listSearchOptionsLabel,
            size: tableLayout.OPTION_CELL_WIDTH,
            minSize: tableLayout.MIN_CELL_WIDTH,
            enableSorting: false,
            Cell: ({ row }: { row: { original: QueryReplacement } }) => {
                const queryReplacementId = row?.original?.id ?? 0;
                return <MenuAction queryReplacementId={queryReplacementId} />;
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
                    data={queryReplacements}
                    enableSorting={true}
                    enableGlobalFilter={true}
                    enableColumnResizing={true}
                    state={tableState}
                    getTableState={
                        async (activeId, pagination, sorting) =>
                            await appDispatch(setTableStateAction(activeId, pagination, sorting))
                    }
                    searchPlaceholder={translations.queryReplacements!.searchPlaceholder}
                    tooltipTranslations={translations.application!.dataTable}
                    onTableEvent={(_event) => {
                        appDispatch(trackUserflowEventAction(_event.type, _event.attributes));
                    }}
                />
            </Box>
        </Grid>
    );
};

export default QueryReplacementList;
