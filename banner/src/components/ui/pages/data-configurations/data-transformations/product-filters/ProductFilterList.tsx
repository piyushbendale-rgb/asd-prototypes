import { UserRole } from '@/enums/user-roles';
import useColumnSize from '@/hooks/useColumnSize';
import { ProductFilter } from '@/models/ProductFilter';
import { tableLayout } from '@/store/app-config/slice';
import Icons from '@/components/ui/common/elements/Icons';
import React, { ReactNode, useMemo, useState } from 'react';
import Box from '@/components/ui/common/elements/layout/Box';
import { openSnackbarAction } from '@/store/snackbar/action';
import DataTable from '@/components/ui/common/data-table/Index';
import { ProcessedError } from '@/store/responseHandling/action';
import { MRT_Row, MRT_TableInstance } from 'material-react-table';
import Switch from '@/components/ui/common/elements/input/Switch';
import JsonEditor from '@/components/ui/common/json-editor/Index';
import { trackUserflowEventAction } from '@/store/user-flow/action';
import GroovyEditor from '@/components/ui/common/groovy-editor/Index';
import DataTableHeader from '@/components/ui/common/data-table/DataTableHeader';
import DataTableActionCell from '@/components/ui/common/data-table/DataTableActionCell';
import SecuredRoleBasedAccess from '@/components/ui/HOC/secured-role-based-access/Index';
import { RootState, useAppDispatch, useAppSelector, useTranslation, useUserOrgRoles } from '@/store';
import { ProductFilterClass } from '@/components/ui/pages/data-configurations/data-transformations/constants';
import MenuAction from '@/components/ui/pages/data-configurations/data-transformations/product-filters/MenuAction';
import { Grid, OptionsHeader } from '@/components/ui/pages/data-configurations/data-transformations/product-filters/styles/ProductFilterList.style';
import { getProductFiltersAction, setTableStateAction, setCurrentProductFilterAction, setFormAction, updateProductFilterAction } from '@/store/product-filters/action';

const MIN_CELL_WIDTH = 70;

const ProductFilterList = () => {
    const appDispatch = useAppDispatch();
    const orgLevelRoles = useUserOrgRoles();
    const { translations } = useTranslation();
    const [loadingIds, setLoadingIds] = useState<Set<number>>(new Set());
    const { productFilters, tableState } = useAppSelector((state: RootState) => state.productFiltersState);
    const getColumnSize = useColumnSize(
        tableLayout.ROW_EXPAND_CELL_WIDTH + tableLayout.STATUS_CELL_WIDTH +
        (([UserRole.ROLE_SUPERUSER, UserRole.ROLE_DEVELOPER].some((role) => orgLevelRoles?.includes(role)) ?? false) ? tableLayout.OPTION_CELL_WIDTH : 0)
    );

    const handleChange = async (event: React.ChangeEvent<HTMLInputElement>, row: ProductFilter): Promise<void> => {
        const { id = 0 } = row;
        setLoadingIds(prevLoadingIds => new Set<number>(prevLoadingIds).add(id));
        try {
            await appDispatch(updateProductFilterAction(id, { ...row, enabled: event.target.checked }));
        } catch (error) {
            const { errorStringSet } = error as ProcessedError;
            appDispatch(openSnackbarAction('error', errorStringSet));
            appDispatch(getProductFiltersAction());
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
            accessorKey: 'id',
            header: translations.productFilters!.productFilterListIdLabel,
            Header: <DataTableHeader text={translations.productFilters!.productFilterListIdLabel} />,
            size: getColumnSize(0.10),
            minSize: MIN_CELL_WIDTH,
            maxSize: tableLayout.MAX_CELL_WIDTH,
            sortingFn: 'SortLexicographically',
            Cell: ({ row, renderedCellValue }: { row: MRT_Row<ProductFilter>, renderedCellValue: ReactNode }) => {
                return (
                    <SecuredRoleBasedAccess
                        orgRoles={[UserRole.ROLE_SUPERUSER, UserRole.ROLE_DEVELOPER]}
                        fallback={renderedCellValue}
                    >
                        <DataTableActionCell
                            onClick={() => {
                                appDispatch(setCurrentProductFilterAction(row.original));
                                appDispatch(setFormAction({ type: 'OPEN_EDIT_FORM' }));
                            }}>
                            {renderedCellValue}
                        </DataTableActionCell>
                    </SecuredRoleBasedAccess>
                );
            },
        },
        {
            accessorKey: 'class',
            header: translations.productFilters!.productFilterListFilterClassLabel,
            Header: <DataTableHeader text={translations.productFilters!.productFilterListFilterClassLabel} />,
            size: getColumnSize(([UserRole.ROLE_SUPERUSER, UserRole.ROLE_DEVELOPER].some((role) => orgLevelRoles?.includes(role)) ?? false) ? 0.14 : 0.15),
            minSize: MIN_CELL_WIDTH,
            maxSize: tableLayout.MAX_CELL_WIDTH,
            sortingFn: 'SortLexicographically'
        },
        {
            accessorKey: 'type',
            header: translations.productFilters!.productFilterListTypeLabel,
            size: getColumnSize(0.10),
            minSize: MIN_CELL_WIDTH,
            maxSize: tableLayout.MAX_CELL_WIDTH,
            sortingFn: 'SortLexicographically'
        },
        {
            accessorFn: (row: ProductFilter) => {
                const outputs = row.config?.newFields;
                return Array.isArray(outputs) ? outputs.join(', ') : '-';
            },
            header: translations.productFilters!.productFilterListOutputsLabel,
            size: getColumnSize(0.55),
            minSize: MIN_CELL_WIDTH,
            maxSize: tableLayout.MAX_CELL_WIDTH,
            sortingFn: 'SortLexicographically',
        },
        {
            accessorKey: 'order',
            header: translations.productFilters!.productFilterListOrderLabel,
            size: getColumnSize(0.10),
            minSize: MIN_CELL_WIDTH,
            maxSize: tableLayout.MAX_CELL_WIDTH,
            sortingFn: 'SortLexicographically'
        },
        {
            accessorKey: 'enabled',
            header: translations.productFilters!.productFilterListColumnStatusLabel,
            Header: () =>
                <OptionsHeader>
                    {([UserRole.ROLE_SUPERUSER, UserRole.ROLE_DEVELOPER].some((role) => orgLevelRoles?.includes(role)) ?? false)
                        ? <Icons.LockOutlined fontSize='small' />
                        : ''}
                    <DataTableHeader text={translations.productFilters!.productFilterListColumnStatusLabel} />
                </OptionsHeader>,
            size: tableLayout.STATUS_CELL_WIDTH,
            minSize: MIN_CELL_WIDTH,
            maxSize: tableLayout.MAX_CELL_WIDTH,
            Cell: ({ row }: { row: MRT_Row<ProductFilter> }) => (
                <SecuredRoleBasedAccess
                    orgRoles={[UserRole.ROLE_SUPERUSER, UserRole.ROLE_DEVELOPER]}
                    fallback={
                        <>
                            {
                                row.original.enabled
                                    ? translations.productFilters!.columnStatusEnabled
                                    : translations.productFilters!.columnStatusDisabled
                            }
                        </>
                    }
                >
                    <Switch
                        checked={row.original.enabled
                        }
                        label={
                            row.original.enabled
                                ? translations.productFilters!.columnStatusEnabled
                                : translations.productFilters!.columnStatusDisabled
                        }
                        disabled={loadingIds.has(row?.original.id ?? 0)}
                        isLoading={loadingIds.has(row?.original.id ?? 0)}
                        onChange={event => handleChange(event, row.original)}
                    />

                </SecuredRoleBasedAccess>
            ),
        },
        ...(
            ([UserRole.ROLE_SUPERUSER, UserRole.ROLE_DEVELOPER].some((role) => orgLevelRoles?.includes(role)) ?? false) ?
                [{
                    accessorKey: 'option',
                    header: translations.productFilters!.listSearchOptionsLabel,
                    Header: () =>
                        <OptionsHeader>
                            <Icons.LockOutlined fontSize='small' />
                            {translations.productFilters!.listSearchOptionsLabel}
                        </OptionsHeader>,
                    size: tableLayout.OPTION_CELL_WIDTH,
                    minSize: MIN_CELL_WIDTH,
                    enableSorting: false,
                    Cell: ({ row }: { row: { original: ProductFilter } }) => {
                        const productFilterId = row?.original?.id ?? 0;
                        return <MenuAction filterId={productFilterId} />;
                    },
                }]
                : []
        ),
    ];

    const productFiltersData = useMemo(() => {
        const allowedProductFilterClasses = Object.values(ProductFilterClass);
        return productFilters.filter(filter => allowedProductFilterClasses.includes(filter.class));
    }, [productFilters]);

    return (
        <Grid
            container
            spacing={1}
            data-automationtestid='list'
        >
            <Box>
                <DataTable
                    data={productFiltersData}
                    columns={columns}
                    enableSorting={true}
                    enableGlobalFilter={true}
                    enableColumnResizing={true}
                    state={tableState}
                    getTableState={
                        async (activeId, pagination, sorting) =>
                            await appDispatch(setTableStateAction(activeId, pagination, sorting))
                    }
                    searchPlaceholder={translations.productFilters!.searchPlaceholder}
                    tooltipTranslations={translations.application!.dataTable}
                    globalFilterFn={'FilterByAllModelAttributes'}
                    detailPanelKey={'config'}
                    renderDetailPanel={(
                        { row, table }
                            : { row: { original: ProductFilter }, table: MRT_TableInstance<ProductFilter> }) =>
                        [ProductFilterClass.script].includes(row.original.class) ?
                            <GroovyEditor
                                readonly={true}
                                script={row.original.config.script as string}
                                searchTerm={table.getState().globalFilter ?? ''}
                            /> :
                            <JsonEditor
                                readonly={true}
                                searchTerm={table.getState().globalFilter ?? ''}
                                jsonString={JSON.stringify(row.original.config, null, 2)}
                            />
                    }
                    onTableEvent={(_event) => {
                        appDispatch(trackUserflowEventAction(_event.type, _event.attributes));
                    }}
                />
            </Box>
        </Grid>
    );
};

export default ProductFilterList;
