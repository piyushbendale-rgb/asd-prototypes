import React from 'react';
import { Redirects } from '@/models/Redirects';
import { MRT_Row } from 'material-react-table';
import useColumnSize from '@/hooks/useColumnSize';
import { tableLayout } from '@/store/app-config/slice';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import DataTable from '@/components/ui/common/data-table/Index';
import { trackUserflowEventAction } from '@/store/user-flow/action';
import DataTableHeader from '@/components/ui/common/data-table/DataTableHeader';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import DataTableActionCell from '@/components/ui/common/data-table/DataTableActionCell';
import MenuAction from '@/components/ui/pages/search-optimizations/redirects/MenuAction';
import { Grid } from '@/components/ui/pages/search-optimizations/redirects/styles/RedirectsList.style';
import { setCurrentRedirectsAction, setFormAction, setSearchDataAction, setTableStateAction } from '@/store/redirects/action';

const RedirectsList: React.FC<{}> = () => {
    const { redirects, tableState } = useAppSelector((state: RootState) => state.redirectsState);
    const { translations } = useTranslation();
    const appDispatch = useAppDispatch();
    const getColumnSize = useColumnSize(tableLayout.OPTION_CELL_WIDTH);

    const columns = [
        {
            accessorFn: (row: { terms: Array<string> }) => row.terms.join(', '),
            accessorKey: 'terms',
            header: translations.redirects!.listSearchQueryLabel,
            Header: <DataTableHeader text={translations.redirects!.listSearchQueryLabel} />,
            size: getColumnSize(0.60),
            minSize: tableLayout.MIN_CELL_WIDTH,
            maxSize: tableLayout.MAX_CELL_WIDTH,
            sortingFn: 'SortLexicographically',
            Cell: ({ row, renderedCellValue }: { row: { original: Redirects }, renderedCellValue: React.ReactNode }) => {
                return (
                    <DataTableActionCell
                        onClick={() => {
                            appDispatch(setCurrentRedirectsAction(row.original));
                            appDispatch(setFormAction({ type: 'OPEN_EDIT_FORM' }));
                        }}>
                        {renderedCellValue}
                    </DataTableActionCell>
                );
            },
        },
        {
            accessorKey: 'url',
            header: translations.redirects!.listSearchRedirectsLabel,
            Header: <DataTableHeader text={translations.redirects!.listSearchRedirectsLabel} />,
            size: getColumnSize(0.39),
            minSize: tableLayout.MIN_CELL_WIDTH,
            maxSize: tableLayout.MAX_CELL_WIDTH,
            sortingFn: 'SortLexicographically',
            Cell: ({ renderedCellValue }: { renderedCellValue: React.ReactNode }) => <>
                <Icons.ArrowForward sx={{ width: 16, height: 16, mr: 1 }} />
                {renderedCellValue}
            </>
        },
        {
            accessorKey: 'option',
            header: translations.redirects!.listSearchOptionsLabel,
            size: tableLayout.OPTION_CELL_WIDTH,
            minSize: tableLayout.MIN_CELL_WIDTH,
            enableSorting: false,
            Cell: ({ row }: { row: { original: Redirects } }) => {
                const redirectUrl = row?.original?.url;
                return <MenuAction redirectId={redirectUrl} />;
            },
        },
    ];

    const OnGetVisibleRows = async (data: MRT_Row<Redirects>[]) => {
        const activeRows = data.map((row) => row.original);
        await appDispatch(setSearchDataAction(activeRows));
    };

    return (
        <Grid
            container
            spacing={1}
            data-automationtestid='list'
        >
            <Box>
                <DataTable
                    columns={columns}
                    data={redirects}
                    enableSorting={true}
                    enableGlobalFilter={true}
                    enableColumnResizing={true}
                    state={tableState}
                    getFilteredRowData={OnGetVisibleRows}
                    getTableState={
                        async (activeId, pagination, sorting) =>
                            await appDispatch(setTableStateAction(activeId, pagination, sorting))
                    }
                    searchPlaceholder={translations.redirects!.searchPlaceholder}
                    tooltipTranslations={translations.application!.dataTable}
                    onTableEvent={(_event) => {
                        appDispatch(trackUserflowEventAction(_event.type, _event.attributes));
                    }}
                />
            </Box>
        </Grid>
    );
};

export default RedirectsList;
