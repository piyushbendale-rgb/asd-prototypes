import React, { useState } from 'react';
import useColumnSize from '@/hooks/useColumnSize';
import { tableLayout } from '@/store/app-config/slice';
import { openSnackbarAction } from '@/store/snackbar/action';
import DataTable from '@/components/ui/common/data-table/Index';
import { ProcessedError } from '@/store/responseHandling/action';
import Switch from '@/components/ui/common/elements/input/Switch';
import { trackUserflowEventAction } from '@/store/user-flow/action';
import { AutoCompleteCurations } from '@/models/AutoCompleteCurations';
import DataTableHeader from '@/components/ui/common/data-table/DataTableHeader';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import DataTableActionCell from '@/components/ui/common/data-table/DataTableActionCell';
import MenuAction from '@/components/ui/pages/search-optimizations/auto-complete/auto-complete-curations/MenuAction';
import { Grid, Container } from '@/components/ui/pages/search-optimizations/auto-complete/auto-complete-curations/styles/AutoCompleteCurationsList.style';
import { setFormAction, setTableStateAction, setCurrentAutoCompleteCurationsAction, updateAutoCompleteCurationsAction, reorderAutoCompleteCurationsAction, getAutoCompleteCurationsAction } from '@/store/auto-complete-curations/action';

const AutoCompleteCurationsList: React.FC<{}> = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const [loadingIds, setLoadingIds] = useState<Set<number>>(new Set());
    const getColumnSize = useColumnSize(tableLayout.OPTION_CELL_WIDTH + tableLayout.STATUS_CELL_WIDTH + 60);
    const { tableState, autoCompleteCurations } = useAppSelector((state: RootState) => state.autoCompleteCurationsState);

    const handleChange = async (
        event: React.ChangeEvent<HTMLInputElement>,
        query: string,
        priority: number,
        id: number,
    ): Promise<void> => {
        const enabled = event.target.checked;
        setLoadingIds(prevLoadingIds => new Set<number>(prevLoadingIds).add(id));
        try {
            const updatedAutoCompleteCurationsList: AutoCompleteCurations = {
                id,
                enabled,
                priority,
                query
            };
            await appDispatch(updateAutoCompleteCurationsAction(id, updatedAutoCompleteCurationsList));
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

    const handleReorderAutoCompleteConfigurations = async (data: AutoCompleteCurations[]) => {
        try {
            await appDispatch(reorderAutoCompleteCurationsAction(data));
        } catch (error) {
            await appDispatch(getAutoCompleteCurationsAction());
        }
    };

    const columns = [
        {
            accessorKey: 'name',
            accessorFn: (row: AutoCompleteCurations) => row.query,
            header: translations.autoComplete!.autoCompleteListWordLabel,
            Header: <DataTableHeader text={translations.autoComplete!.autoCompleteListWordLabel} />,
            size: getColumnSize(0.99),
            minSize: tableLayout.MIN_CELL_WIDTH,
            maxSize: tableLayout.MAX_CELL_WIDTH,
            Cell: ({ row, renderedCellValue }: { row: { original: AutoCompleteCurations }, renderedCellValue: React.ReactNode }) => {
                return (
                    <DataTableActionCell
                        onClick={() => {
                            appDispatch(setCurrentAutoCompleteCurationsAction(row.original));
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
            Cell: ({ row }: { row: { original: AutoCompleteCurations } }) => (
                <Switch
                    checked={row.original.enabled}
                    label={row.original.enabled
                        ? translations.autoComplete!.autoCompleteListStatusEnabled
                        : translations.autoComplete!.autoCompleteListStatusDisabled}
                    disabled={loadingIds.has(row?.original.id ?? 0)}
                    isLoading={loadingIds.has(row?.original.id ?? 0)}
                    onChange={event =>
                        handleChange(event,
                            row.original.query,
                            row?.original.priority ?? 0,
                            row.original.id ?? 0
                        )
                    }
                />
            ),
        },
        {
            accessorKey: 'option',
            header: translations.autoComplete!.autoCompleteListOptionLabel,
            size: tableLayout.OPTION_CELL_WIDTH,
            minSize: tableLayout.MIN_CELL_WIDTH,
            Cell: ({ row }: { row: { original: AutoCompleteCurations } }) => {
                const autoCompleteCurationId = row.original.id ?? 0;
                return <MenuAction autoCompleteCurationId={autoCompleteCurationId} />;
            },
        },
    ];

    return (
        <Grid
            container
            spacing={1}
        >
            <Container>
                <DataTable
                    columns={columns}
                    data={autoCompleteCurations}
                    enableGlobalFilter={true}
                    enableRowOrdering={true}
                    enablePagination={false}
                    enableColumnResizing={true}
                    getReorderRowData={handleReorderAutoCompleteConfigurations}
                    state={tableState}
                    searchPlaceholder={translations.autoComplete!.customPopularSearchSearchPlaceholder}
                    getTableState={
                        async (activeId) =>
                            await appDispatch(setTableStateAction(activeId))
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

export default AutoCompleteCurationsList;
