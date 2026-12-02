import React, { useState } from 'react';
import { ExactMatch } from '@/models/ExactMatch';
import useColumnSize from '@/hooks/useColumnSize';
import { tableLayout } from '@/store/app-config/slice';
import Box from '@/components/ui/common/elements/layout/Box';
import { openSnackbarAction } from '@/store/snackbar/action';
import DataTable from '@/components/ui/common/data-table/Index';
import { ProcessedError } from '@/store/responseHandling/action';
import Switch from '@/components/ui/common/elements/input/Switch';
import { trackUserflowEventAction } from '@/store/user-flow/action';
import DataTableHeader from '@/components/ui/common/data-table/DataTableHeader';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import DataTableActionCell from '@/components/ui/common/data-table/DataTableActionCell';
import MenuAction from '@/components/ui/pages/search-optimizations/exact-match/MenuAction';
import { Grid } from '@/components/ui/pages/search-optimizations/exact-match/styles/ExactMatchList.style';
import { updateExactMatchAction, setTableStateAction, setFormAction, setCurrentExactMatchAction } from '@/store/exact-match/action';

const ExactMatchList: React.FC<{}> = () => {
    // TODO: findout better approach to handle the loading ids. figure out on re-render if its reinitiating, need to use useCallback?
    const [loadingIds, setLoadingIds] = useState<Set<number>>(new Set());
    const { exactMatches, tableState } = useAppSelector((state: RootState) => state.exactMatchesState);
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const getColumnSize = useColumnSize(tableLayout.STATUS_CELL_WIDTH + tableLayout.OPTION_CELL_WIDTH);

    const handleChange = async (
        event: React.ChangeEvent<HTMLInputElement>,
        term: string,
        id: number,
    ): Promise<void> => {
        const enabled = event.target.checked;
        const updatedExactMatch = new ExactMatch(term, enabled, id);
        setLoadingIds(prevLoadingIds => new Set<number>(prevLoadingIds).add(id));
        try {
            await appDispatch(updateExactMatchAction(id, updatedExactMatch));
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
            accessorKey: 'term',
            header: translations.exactMatch!.exactMatchListWordLabel,
            Header: <DataTableHeader text={translations.exactMatch!.exactMatchListWordLabel} />,
            size: getColumnSize(0.98),
            minSize: tableLayout.MIN_CELL_WIDTH,
            maxSize: tableLayout.MAX_CELL_WIDTH,
            sortingFn: 'SortLexicographically',
            Cell: ({ row, renderedCellValue }: { row: { original: ExactMatch }, renderedCellValue: React.ReactNode }) => {
                return (
                    <DataTableActionCell
                        onClick={() => {
                            appDispatch(setCurrentExactMatchAction(row.original));
                            appDispatch(setFormAction({ type: 'OPEN_EDIT_FORM' }));
                        }}>
                        {renderedCellValue}
                    </DataTableActionCell>
                );
            },
        },
        {
            accessorKey: 'enabled',
            header: translations.exactMatch!.exactMatchListStatusLabel,
            size: tableLayout.STATUS_CELL_WIDTH,
            minSize: tableLayout.MIN_CELL_WIDTH,
            Cell: ({ row }: { row: { original: ExactMatch } }) => (
                <Switch
                    checked={row.original.enabled}
                    label={row.original.enabled
                        ? translations.exactMatch!.exactMatchListStatusEnabled
                        : translations.exactMatch!.exactMatchListStatusDisabled}
                    disabled={loadingIds.has(row?.original.id ?? 0)}
                    isLoading={loadingIds.has(row?.original.id ?? 0)}
                    onChange={event =>
                        handleChange(event, row.original.term, row?.original.id ?? 0)
                    }
                />
            ),
        },
        {
            accessorKey: 'option',
            header: translations.exactMatch!.listSearchOptionsLabel,
            size: tableLayout.OPTION_CELL_WIDTH,
            minSize: tableLayout.MIN_CELL_WIDTH,
            enableSorting: false,
            Cell: ({ row }: { row: { original: ExactMatch } }) => {
                const exactMatchId = row?.original?.id ?? 0;
                return <MenuAction exactMatchId={exactMatchId} />;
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
                    data={exactMatches}
                    enableSorting={true}
                    enableGlobalFilter={true}
                    enableColumnResizing={true}
                    state={tableState}
                    getTableState={
                        async (activeId, pagination, sorting) =>
                            await appDispatch(setTableStateAction(activeId, pagination, sorting))
                    }
                    searchPlaceholder={translations.exactMatch!.searchPlaceholder}
                    tooltipTranslations={translations.application!.dataTable}
                    onTableEvent={(_event) => {
                        appDispatch(trackUserflowEventAction(_event.type, _event.attributes));
                    }}
                />
            </Box>
        </Grid>
    );
};

export default ExactMatchList;
