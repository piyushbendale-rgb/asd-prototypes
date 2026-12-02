import React, { useState } from 'react';
import useColumnSize from '@/hooks/useColumnSize';
import { tableLayout } from '@/store/app-config/slice';
import Box from '@/components/ui/common/elements/layout/Box';
import { openSnackbarAction } from '@/store/snackbar/action';
import DataTable from '@/components/ui/common/data-table/Index';
import { ProcessedError } from '@/store/responseHandling/action';
import Switch from '@/components/ui/common/elements/input/Switch';
import { trackUserflowEventAction } from '@/store/user-flow/action';
import { SpellCorrectionBlocklist } from '@/models/SpellCorrectionBlocklist';
import DataTableHeader from '@/components/ui/common/data-table/DataTableHeader';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import DataTableActionCell from '@/components/ui/common/data-table/DataTableActionCell';
import MenuAction from '@/components/ui/pages/search-optimizations/spell-correction-blocklist/MenuAction';
import { Grid } from '@/components/ui/pages/search-optimizations/spell-correction-blocklist/styles/SpellCorrectionBlocklistList.style';
import { getSpellCorrectionBlocklistAction, updateSpellCorrectionBlocklistAction, setTableStateAction, setFormAction, setCurrentSpellCorrectionBlocklistAction } from '@/store/spell-correction-blocklist/action';

const SpellCorrectionBlocklistList: React.FC<{}> = () => {
    const [loadingIds, setLoadingIds] = useState<Set<number>>(new Set());
    const { spellCorrectionBlocklist, tableState } = useAppSelector((state: RootState) => state.spellCorrectionBlocklistState);
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const getColumnSize = useColumnSize(tableLayout.STATUS_CELL_WIDTH + tableLayout.OPTION_CELL_WIDTH);

    const handleChange = async (
        event: React.ChangeEvent<HTMLInputElement>,
        row: SpellCorrectionBlocklist,
    ): Promise<void> => {
        const { id = 0 } = row;
        const enabled = event.target.checked;
        const updatedSpellCorrectionBlocklist = new SpellCorrectionBlocklist(row.term, enabled, row.id);

        setLoadingIds(prevLoadingIds => new Set<number>(prevLoadingIds).add(id));
        try {
            await appDispatch(updateSpellCorrectionBlocklistAction(id, updatedSpellCorrectionBlocklist));
        } catch (error) {
            const { errorStringSet } = error as ProcessedError;
            appDispatch(openSnackbarAction('error', errorStringSet));
            appDispatch(getSpellCorrectionBlocklistAction());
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
            header: translations.spellCorrectionBlocklist!.listWordLabel,
            Header: <DataTableHeader text={translations.spellCorrectionBlocklist!.listWordLabel} />,
            size: getColumnSize(0.98),
            minSize: tableLayout.MIN_CELL_WIDTH,
            maxSize: tableLayout.MAX_CELL_WIDTH,
            sortingFn: 'SortLexicographically',
            Cell: ({ row, renderedCellValue }: { row: { original: SpellCorrectionBlocklist }, renderedCellValue: React.ReactNode }) => {
                return (
                    <DataTableActionCell
                        onClick={() => {
                            appDispatch(setCurrentSpellCorrectionBlocklistAction(row.original));
                            appDispatch(setFormAction({ type: 'OPEN_EDIT_FORM' }));
                        }}>
                        {renderedCellValue}
                    </DataTableActionCell>
                );
            },
        },
        {
            accessorKey: 'enabled',
            header: translations.spellCorrectionBlocklist!.listSearchStatusLabel,
            size: tableLayout.STATUS_CELL_WIDTH,
            minSize: tableLayout.MIN_CELL_WIDTH,
            Cell: ({ row }: { row: { original: SpellCorrectionBlocklist } }) => (
                <Switch
                    checked={row.original.enabled}
                    label={row.original.enabled
                        ? translations.spellCorrectionBlocklist!.statusEnabled
                        : translations.spellCorrectionBlocklist!.statusDisabled}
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
            header: translations.spellCorrectionBlocklist!.listSearchOptionsLabel,
            size: tableLayout.OPTION_CELL_WIDTH,
            minSize: tableLayout.MIN_CELL_WIDTH,
            enableSorting: false,
            Cell: ({ row }: { row: { original: SpellCorrectionBlocklist } }) => {
                const spellCorrectionBlocklistId = row?.original?.id ?? 0;
                return <MenuAction spellCorrectionBlocklistId={spellCorrectionBlocklistId} />;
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
                    data={spellCorrectionBlocklist}
                    enableSorting={true}
                    enableGlobalFilter={true}
                    enableColumnResizing={true}
                    state={tableState}
                    getTableState={
                        async (activeId, pagination, sorting) =>
                            await appDispatch(setTableStateAction(activeId, pagination, sorting))
                    }
                    searchPlaceholder={translations.spellCorrectionBlocklist!.searchPlaceholder}
                    tooltipTranslations={translations.application!.dataTable}
                    onTableEvent={(_event) => {
                        appDispatch(trackUserflowEventAction(_event.type, _event.attributes));
                    }}
                />
            </Box>
        </Grid>
    );
};

export default SpellCorrectionBlocklistList;
