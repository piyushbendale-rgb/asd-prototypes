import React, { ReactNode } from 'react';
import { UserRole } from '@/enums/user-roles';
import useColumnSize from '@/hooks/useColumnSize';
import { FieldFilter } from '@/models/FieldFilter';
import { tableLayout } from '@/store/app-config/slice';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import DataTable from '@/components/ui/common/data-table/Index';
import { MRT_Row, MRT_TableInstance } from 'material-react-table';
import JsonEditor from '@/components/ui/common/json-editor/Index';
import { trackUserflowEventAction } from '@/store/user-flow/action';
import DataTableHeader from '@/components/ui/common/data-table/DataTableHeader';
import DataTableActionCell from '@/components/ui/common/data-table/DataTableActionCell';
import SecuredRoleBasedAccess from '@/components/ui/HOC/secured-role-based-access/Index';
import { setCurrentFieldFilterAction, setTableStateAction, setFormAction } from '@/store/field-filters/action';
import { RootState, useAppDispatch, useAppSelector, useFields, useTranslation, useUserOrgRoles } from '@/store';
import MenuAction from '@/components/ui/pages/data-configurations/data-transformations/field-filters/MenuAction';
import { Grid, OptionsHeader } from '@/components/ui/pages/data-configurations/data-transformations/field-filters/styles/FieldFilterList.style';

const MIN_CELL_WIDTH = 70;

const FieldFilterList = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const { fieldMapByKeyId } = useFields();
    const { fieldFilterClass, fieldFilters, tableState } = useAppSelector((state: RootState) => state.fieldFiltersState);
    const orgLevelRoles = useUserOrgRoles();
    const getColumnSize = useColumnSize(tableLayout.ROW_EXPAND_CELL_WIDTH +
        ([UserRole.ROLE_SUPERUSER, UserRole.ROLE_DEVELOPER].some((role) => orgLevelRoles?.includes(role)) ? tableLayout.OPTION_CELL_WIDTH : 0)
    );

    const columns = [
        {
            accessorKey: 'id',
            header: translations.fieldFilters!.fieldFilterListIdLabel,
            size: getColumnSize(0.21),
            minSize: MIN_CELL_WIDTH,
            maxSize: tableLayout.MAX_CELL_WIDTH,
            sortingFn: 'SortLexicographically',
            Cell: ({ row, renderedCellValue }: { row: MRT_Row<FieldFilter>, renderedCellValue: ReactNode }) => {
                return (
                    <SecuredRoleBasedAccess
                        orgRoles={[UserRole.ROLE_SUPERUSER, UserRole.ROLE_DEVELOPER]}
                        fallback={<>{renderedCellValue}</>}
                    >
                        <DataTableActionCell
                            onClick={() => {
                                appDispatch(setCurrentFieldFilterAction(row.original));
                                appDispatch(setFormAction({ type: 'OPEN_EDIT_FORM' }));
                            }}>
                            {renderedCellValue}
                        </DataTableActionCell>
                    </SecuredRoleBasedAccess>
                );
            },
        },
        {
            accessorKey: 'fieldId',
            accessorFn: (row: { fieldId: number }) => fieldMapByKeyId[row.fieldId]?.name,
            header: translations.fieldFilters!.fieldFilterListFieldLabel,
            Header: <DataTableHeader text={translations.fieldFilters!.fieldFilterListFieldLabel} />,
            size: getColumnSize([UserRole.ROLE_SUPERUSER, UserRole.ROLE_DEVELOPER].some((role) => orgLevelRoles?.includes(role)) ? 0.19 : 0.20),
            minSize: MIN_CELL_WIDTH,
            maxSize: tableLayout.MAX_CELL_WIDTH,
            sortingFn: 'SortLexicographically',
            Cell: ({ row }: { row: MRT_Row<FieldFilter> }) => {
                const field = fieldMapByKeyId?.[row.original.fieldId];
                if (!field) return;
                const label = field.name.length > 0 && `${field.name}`;
                return label;
            },
        },
        {
            accessorKey: 'class',
            header: translations.fieldFilters!.fieldFilterListFilterClassLabel,
            Header: <DataTableHeader text={translations.fieldFilters!.fieldFilterListFilterClassLabel} />,
            size: getColumnSize(0.29),
            minSize: MIN_CELL_WIDTH,
            maxSize: tableLayout.MAX_CELL_WIDTH,
            sortingFn: 'SortLexicographically'
        },
        {
            accessorKey: 'type',
            header: translations.fieldFilters!.fieldFilterListTypeLabel,
            size: getColumnSize(0.15),
            minSize: MIN_CELL_WIDTH,
            maxSize: tableLayout.MAX_CELL_WIDTH,
            sortingFn: 'SortLexicographically'
        },
        {
            accessorKey: 'order',
            header: translations.fieldFilters!.fieldFilterListOrderLabel,
            size: getColumnSize(0.15),
            minSize: MIN_CELL_WIDTH,
            maxSize: tableLayout.MAX_CELL_WIDTH,
            sortingFn: 'SortLexicographically'
        },
        ...(
            ([UserRole.ROLE_SUPERUSER, UserRole.ROLE_DEVELOPER].some((role) => orgLevelRoles?.includes(role)) ?? false)
                ? [{
                    accessorKey: 'option',
                    header: translations.fieldFilters!.listSearchOptionsLabel,
                    Header: () =>
                        <OptionsHeader>
                            <Icons.LockOutlined fontSize='small' />
                            <DataTableHeader text={translations.fieldFilters!.listSearchOptionsLabel} />
                        </OptionsHeader>,
                    size: tableLayout.OPTION_CELL_WIDTH,
                    minSize: MIN_CELL_WIDTH,
                    enableSorting: false,
                    Cell: ({ row }: { row: { original: FieldFilter } }) => {
                        const fieldFilterId = row?.original?.id ?? 0;
                        return <MenuAction filterId={fieldFilterId} />;
                    },
                }]
                : []
        ),
    ];

    return (
        <Grid
            container
            spacing={1}
            data-automationtestid='list'
        >
            <Box>
                <DataTable
                    data={fieldFilters}
                    columns={columns}
                    enableSorting={true}
                    enableGlobalFilter={true}
                    enableColumnResizing={true}
                    state={tableState}
                    getTableState={
                        async (activeId, pagination, sorting) =>
                            await appDispatch(setTableStateAction(activeId, pagination, sorting))
                    }
                    searchPlaceholder={translations.fieldFilters!.searchPlaceholder}
                    tooltipTranslations={translations.application!.dataTable}
                    globalFilterFn={'FilterByAllModelAttributes'}
                    detailPanelKey={'config'}
                    renderDetailPanel={(
                        { row, table }
                            : { row: { original: FieldFilter }, table: MRT_TableInstance<FieldFilter> }) =>
                        [
                            fieldFilterClass.expandNumericRanges,
                            fieldFilterClass.replace
                        ].includes(row.original.class) &&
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

export default FieldFilterList;
