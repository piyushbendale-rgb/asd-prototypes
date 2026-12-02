import React, { useState } from 'react';
import { Synonyms } from '@/models/Synonyms';
import { MRT_Row } from 'material-react-table';
import useColumnSize from '@/hooks/useColumnSize';
import { SynonymsType } from '@/enums/synonyms-type';
import { tableLayout } from '@/store/app-config/slice';
import Icons from '@/components/ui/common/elements/Icons';
import { openSnackbarAction } from '@/store/snackbar/action';
import DataTable from '@/components/ui/common/data-table/Index';
import { ProcessedError } from '@/store/responseHandling/action';
import Switch from '@/components/ui/common/elements/input/Switch';
import { trackUserflowEventAction } from '@/store/user-flow/action';
import DataTableHeader from '@/components/ui/common/data-table/DataTableHeader';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import DataTableActionCell from '@/components/ui/common/data-table/DataTableActionCell';
import MenuAction from '@/components/ui/pages/search-optimizations/synonyms/MenuAction';
import { Container } from '@/components/ui/pages/search-optimizations/synonyms/styles/SynonymsList.style';
import { getSynonymsAction, setCurrentSynonymsAction, setFormAction, setGroupedSearchDataAction, setGroupedSynonymsTableStateAction, setOneWaySearchDataAction, setOneWaySynonymsTableStateAction, updateSynonymsAction } from '@/store/synonyms/action';

const SynonymsList: React.FC<
    {
        type: string
    }
> = (
    {
        type,
    }
) => {
        const [loadingIds, setLoadingIds] = useState<Set<number>>(new Set());
        const { groupedSynonyms, oneWaySynonyms, oneWayTableState, groupedTableState } = useAppSelector((state: RootState) => state.synonymsState);
        const appDispatch = useAppDispatch();
        const { translations } = useTranslation();
        const getColumnSize = useColumnSize(tableLayout.STATUS_CELL_WIDTH + tableLayout.OPTION_CELL_WIDTH);

        const handleChange = async (
            event: React.ChangeEvent<HTMLInputElement>,
            row: Synonyms,
        ): Promise<void> => {
            const { id = 0, alternateTerms = [] } = row;
            const enabled = event.target.checked;
            const updatedSynonyms = new Synonyms(row.terms, row.type, enabled, alternateTerms, id);

            setLoadingIds(prevLoadingIds => new Set<number>(prevLoadingIds).add(id));
            try {
                await appDispatch(updateSynonymsAction(id, updatedSynonyms));
            } catch (error) {
                const { errorStringSet } = error as ProcessedError;
                appDispatch(openSnackbarAction('error', errorStringSet));
                appDispatch(getSynonymsAction());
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
                header: SynonymsType.GROUPED === type ? translations.synonyms!.groupSynonymsListColumnTermsLabel
                    : translations.synonyms!.oneWaySynonymsListColumnSearchingforLabel,
                Header: <DataTableHeader text={SynonymsType.GROUPED === type ? translations.synonyms!.groupSynonymsListColumnTermsLabel
                    : translations.synonyms!.oneWaySynonymsListColumnSearchingforLabel} />,
                size: SynonymsType.ONEWAY === type ? getColumnSize(0.40)
                    : getColumnSize(),
                minSize: tableLayout.MIN_CELL_WIDTH,
                maxSize: tableLayout.MAX_CELL_WIDTH,
                sortingFn: 'SortLexicographically',
                Cell: ({ row, renderedCellValue }: { row: { original: Synonyms }, renderedCellValue: React.ReactNode }) => {
                    return (
                        <DataTableActionCell
                            onClick={() => {
                                appDispatch(setCurrentSynonymsAction(row.original));
                                appDispatch(setFormAction({ type: 'OPEN_EDIT_FORM' }));
                            }}>
                            {renderedCellValue}
                        </DataTableActionCell>
                    );
                }
            },
            ...(SynonymsType.ONEWAY === type ? [{
                accessorFn: (row: { terms: any; alternateTerms?: Array<string> }) => row.alternateTerms?.join(', ') || '',
                header: translations.synonyms!.oneWaySynonymsListColumnAlsoFindsTheseTermsLabel,
                Header: <DataTableHeader text={translations.synonyms!.oneWaySynonymsListColumnAlsoFindsTheseTermsLabel} />,
                size: getColumnSize(0.60),
                minSize: tableLayout.MIN_CELL_WIDTH,
                maxSize: tableLayout.MAX_CELL_WIDTH,
                sortingFn: 'SortLexicographically',
                Cell: ({ renderedCellValue }: { renderedCellValue: React.ReactNode }) => {
                    const cellValue = renderedCellValue as string | undefined;
                    return (
                        <>
                            <Icons.ArrowForward sx={{ width: 16, height: 16, mr: '5px' }} />
                            {cellValue}
                        </>
                    );
                }
            }] : []),
            {
                accessorKey: 'enabled',
                header: translations.synonyms!.listColumnStatusLabel,
                size: tableLayout.STATUS_CELL_WIDTH,
                minSize: tableLayout.MIN_CELL_WIDTH,
                Cell: ({ row }: { row: MRT_Row<Synonyms> }) => (
                    <Switch
                        checked={row.original.enabled}
                        label={row.original.enabled
                            ? translations.synonyms!.columnStatusEnabled
                            : translations.synonyms!.columnStatusDisabled}
                        disabled={loadingIds.has(row?.original.id ?? 0)}
                        isLoading={loadingIds.has(row?.original.id ?? 0)}
                        onChange={event => handleChange(event, row.original)}
                    />
                ),
            },
            {
                accessorKey: 'option',
                header: translations.synonyms!.listColumnOptionsLabel,
                size: tableLayout.OPTION_CELL_WIDTH,
                minSize: tableLayout.MIN_CELL_WIDTH,
                enableSorting: false,
                Cell: ({ row }: { row: MRT_Row<Synonyms> }) => {
                    const exactMatchId = row.original.id ?? 0;
                    return <MenuAction SynonymsId={exactMatchId} type={type} />;
                },
            },
        ];

        const handleGetFilteredRowData = async (data: MRT_Row<Synonyms>[]) => {
            const activeRows = data.map((row) => row.original);
            const action = type === SynonymsType.GROUPED ? setGroupedSearchDataAction : setOneWaySearchDataAction;
            await appDispatch(action(activeRows));
        };

        return (
            <Container
                data-automationtestid='list'
            >
                <DataTable
                    data={SynonymsType.GROUPED === type ? groupedSynonyms : oneWaySynonyms}
                    columns={columns}
                    enableSorting={true}
                    enableGlobalFilter={true}
                    enableColumnResizing={true}
                    getTableState={
                        async (activeId, pagination, sorting) =>
                            (type === SynonymsType.GROUPED)
                                ? await appDispatch(setGroupedSynonymsTableStateAction(activeId, pagination, sorting))
                                : await appDispatch(setOneWaySynonymsTableStateAction(activeId, pagination, sorting))
                    }
                    getFilteredRowData={handleGetFilteredRowData}
                    searchPlaceholder={translations.synonyms!.searchPlaceholder}
                    state={SynonymsType.GROUPED === type ? groupedTableState : oneWayTableState}
                    tooltipTranslations={translations.application!.dataTable}
                    onTableEvent={(_event) => {
                        appDispatch(trackUserflowEventAction(_event.type, _event.attributes));
                    }}
                />
            </Container>
        );
    };

export default SynonymsList;
