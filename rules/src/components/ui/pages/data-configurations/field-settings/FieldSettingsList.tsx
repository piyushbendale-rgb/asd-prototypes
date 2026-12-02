import { Field } from '@/models/Field';
import useColumnSize from '@/hooks/useColumnSize';
import React, { useReducer, useMemo } from 'react';
import { tableLayout } from '@/store/app-config/slice';
import { MRT_Column, MRT_Row } from 'material-react-table';
import DataTable from '@/components/ui/common/data-table/Index';
import { useFields, useAppDispatch, useTranslation } from '@/store';
import { trackUserflowEventAction } from '@/store/user-flow/action';
import Checkbox from '@/components/ui/common/elements/input/Checkbox/Index';
import DataTableHeader from '@/components/ui/common/data-table/DataTableHeader';
import FieldWrapper from '@/components/ui/pages/data-configurations/field-settings/FieldWrapper';
import { fieldTypeOptions, multiValuedOptions } from '@/components/ui/pages/data-configurations/field-settings/constants';
import { setFieldSettingsEditingModeAction, setFieldSettingsTableStateAction, updateFieldAction } from '@/store/fields/fieldSettings-action';
import { Grid, StandardSelect, TextField, CustomMenuItem } from '@/components/ui/pages/data-configurations/field-settings/styles/FieldSettingsList.style';

type FieldMappingsState = {
    loadingIds: string[];
    errorIds: { [key: string]: string };
};

type Action =
    { type: 'SET_LOADING_ID'; payload: string }
    | { type: 'RESET_LOADING_ID'; payload: string }
    | { type: 'SET_ERROR_ID'; payload: { columnId: string, message: string } }
    | { type: 'RESET_ERROR_ID'; payload: string };

const initialState: FieldMappingsState = {
    loadingIds: [],
    errorIds: {}
};

function reducer(state: FieldMappingsState, action: Action): FieldMappingsState {
    switch (action.type) {
        case 'SET_LOADING_ID':
            return { ...state, loadingIds: [...state.loadingIds, action.payload] };
        case 'RESET_LOADING_ID':
            return { ...state, loadingIds: state.loadingIds.filter(id => id !== action.payload) };
        case 'SET_ERROR_ID':
            return { ...state, errorIds: { ...state.errorIds, [action.payload.columnId]: action.payload.message } };
        case 'RESET_ERROR_ID':
            const { [action.payload]: _, ...updatedErrorIds } = state.errorIds;
            return { ...state, errorIds: updatedErrorIds };
        default: //RESET state
            return initialState;
    }
};


const FieldSettingsList = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const getColumnSize = useColumnSize(tableLayout.OPTION_CELL_WIDTH);
    const { fields, fieldMapByKeyId, fieldSettingsTableState, fieldSettingsEditingMode } = useFields();
    const data = useMemo(() => {
        return fields.map(fieldId => fieldMapByKeyId[fieldId]);
    }, [fields, fieldMapByKeyId]);

    const [state, dispatch] = useReducer(reducer, initialState);
    const { loadingIds, errorIds } = state;

    const handleFieldChange = async (fieldId: number = 0, updatedFieldAttributes: Partial<Field>, columnId: string) => {
        if (!fieldSettingsEditingMode) return;
        const mappingKey = `${fieldId}-${columnId}`;
        try {
            dispatch({ type: 'RESET_ERROR_ID', payload: mappingKey });
            dispatch({ type: 'SET_LOADING_ID', payload: mappingKey });
            await appDispatch(updateFieldAction(fieldId, updatedFieldAttributes));
        }
        catch (error) {
            dispatch({ type: 'SET_ERROR_ID', payload: { columnId: mappingKey, message: '' } });
        }
        finally {
            dispatch({ type: 'RESET_LOADING_ID', payload: mappingKey });
        }
    };

    const columns = [
        {
            accessorKey: 'name',
            accessorFn: (row: { name: string }) => row.name ?? '',
            header: translations.fieldSettings!.fieldSettingsListFieldLabel,
            Header: <DataTableHeader text={translations.fieldSettings!.fieldSettingsListFieldLabel} />,
            size: getColumnSize(0.23),
            minSize: tableLayout.MIN_CELL_WIDTH,
            maxSize: tableLayout.MAX_CELL_WIDTH,
            sortingFn: 'SortLexicographically'
        },
        {
            accessorKey: 'displayName',
            accessorFn: (row: { displayName: string }) => row.displayName ?? '',
            header: translations.fieldSettings!.fieldSettingsListDisplayNameLabel,
            Header: <DataTableHeader text={translations.fieldSettings!.fieldSettingsListDisplayNameLabel} />,
            size: getColumnSize(0.14),
            minSize: tableLayout.MIN_CELL_WIDTH,
            maxSize: tableLayout.MAX_CELL_WIDTH,
            sortingFn: 'SortLexicographically',
            Cell: ({ row, column }: { row: MRT_Row<Field>; column: MRT_Column<Field> }) => {
                const { id, type, displayName } = row.original;
                return (
                    <FieldWrapper
                        showToolTip={row.original.type === fieldTypeOptions['ignore']}
                        toolTipText={translations.fieldSettings!.fieldTypeOptionIgnoreTooltip}
                    >
                        <TextField
                            fullWidth
                            size="small"
                            variant="outlined"
                            defaultValue={displayName}
                            onBlur={(e: any) => {
                                const value = e.target.value;
                                if (value.length > 256) {
                                    dispatch({
                                        type: 'SET_ERROR_ID',
                                        payload: {
                                            columnId: `${row.original.id}-${column.id}`,
                                            message: translations.application!.validations.maxLength.replace('__length__', '256')
                                        }
                                    });
                                }
                                else {
                                    const updatedFieldAttributes = {
                                        displayName: value
                                    };
                                    handleFieldChange(id, updatedFieldAttributes, column.id);
                                }
                            }}
                            error={errorIds.hasOwnProperty(`${row.original.id}-${column.id}`)}
                            helperText={errorIds[`${id}-${column.id}`]}
                            disabled={!fieldSettingsEditingMode || type === fieldTypeOptions['ignore']}
                        />
                    </FieldWrapper>
                );
            },
        },
        {
            accessorKey: 'type',
            accessorFn: (row: { type: string }) => row.type ?? '',
            header: translations.fieldSettings!.fieldSettingsListTypeLabel,
            Header: <DataTableHeader text={translations.fieldSettings!.fieldSettingsListTypeLabel} />,
            size: getColumnSize(0.12),
            minSize: tableLayout.MIN_CELL_WIDTH,
            maxSize: tableLayout.MAX_CELL_WIDTH,
            sortingFn: 'SortLexicographically',
            Cell: ({ row, column }: { row: MRT_Row<Field>; column: MRT_Column<Field> }) => {
                const { id, type } = row.original;
                return (
                    <FieldWrapper>
                        <StandardSelect
                            fullWidth
                            size="small"
                            variant="outlined"
                            value={type}
                            onChange={(e: any) => {
                                const value = e.target.value;
                                const updatedFieldAttributes = {
                                    type: value,
                                    ...(
                                        ![fieldTypeOptions['float'], fieldTypeOptions['integer']].includes(value)
                                            ? { facetRanges: [] }
                                            : {}
                                    )
                                };
                                handleFieldChange(id, updatedFieldAttributes, column.id);
                            }}
                            error={errorIds.hasOwnProperty(`${row.original.id}-${column.id}`)}
                            helperText={errorIds[`${id}-${column.id}`]}
                            isLoading={loadingIds.includes(`${row.original.id}-${column.id}`)}
                            disabled={!fieldSettingsEditingMode}
                        >
                            {
                                Object.keys(fieldTypeOptions)
                                    .filter(option =>
                                        row.original.facetWidgetType === 'slider'
                                            ? ['float', 'integer'].includes(option)
                                            : true
                                    ).map((option: string, index: number) => (
                                        <CustomMenuItem key={index + 1} value={fieldTypeOptions[option]}>
                                            {translations.fieldSettings?.[`fieldTypeOptions-${option}`]}
                                        </CustomMenuItem>
                                    ))
                            }
                        </StandardSelect>
                    </FieldWrapper>
                );
            },
        },
        {
            accessorKey: 'multiValuedDelimiter',
            accessorFn: (row: { multiValuedDelimiter: string | null }) => row.multiValuedDelimiter ?? multiValuedOptions['no'],
            header: translations.fieldSettings!.fieldSettingsListMultiValuedDelimiterLabel,
            Header: <DataTableHeader text={translations.fieldSettings!.fieldSettingsListMultiValuedDelimiterLabel} />,
            size: getColumnSize(0.08),
            minSize: tableLayout.MIN_CELL_WIDTH,
            maxSize: tableLayout.MAX_CELL_WIDTH,
            sortingFn: 'SortLexicographically',
            Cell: ({ row, column }: { row: MRT_Row<Field>; column: MRT_Column<Field> }) => {
                const { id, type, multiValuedDelimiter, multiValued } = row.original;
                return (
                    <FieldWrapper
                        showToolTip={type === fieldTypeOptions['ignore']}
                        toolTipText={translations.fieldSettings!.fieldTypeOptionIgnoreTooltip}
                    >
                        <StandardSelect
                            fullWidth
                            size="small"
                            variant="outlined"
                            value={multiValued ? multiValuedDelimiter : multiValuedOptions['no']}
                            onChange={(e: any) => {
                                const value = e.target.value;
                                const updatedFieldAttributes = {
                                    multiValued: value !== multiValuedOptions['no'],
                                    multiValuedDelimiter: value !== multiValuedOptions['no'] ? value : null
                                };
                                handleFieldChange(id, updatedFieldAttributes, column.id);
                            }}
                            error={errorIds.hasOwnProperty(`${row.original.id}-${column.id}`)}
                            disabled={!fieldSettingsEditingMode || type === fieldTypeOptions['ignore']}
                            isLoading={loadingIds.includes(`${row.original.id}-${column.id}`)}
                        >
                            {Object.keys(multiValuedOptions).map((option: string, index: number) => (
                                <CustomMenuItem key={index} value={multiValuedOptions[option]}>
                                    {translations.fieldSettings?.[`multiValuedOptions-${option}`]}
                                </CustomMenuItem>
                            ))}
                        </StandardSelect>
                    </FieldWrapper >
                );
            },
        },
        {
            accessorKey: 'displayed',
            accessorFn: (row: { displayed: boolean }) => row.displayed ?? false,
            header: translations.fieldSettings!.fieldSettingsListDisplayedLabel,
            Header: <DataTableHeader text={translations.fieldSettings!.fieldSettingsListDisplayedLabel} />,
            size: getColumnSize(0.08),
            minSize: tableLayout.MIN_CELL_WIDTH_CHECKBOX,
            maxSize: tableLayout.MAX_CELL_WIDTH,
            sortingFn: 'SortLexicographically',
            Cell: ({ row, column }: { row: MRT_Row<Field>; column: MRT_Column<Field> }) =>
                <FieldWrapper
                    showToolTip={row.original.type === fieldTypeOptions['ignore']}
                    toolTipText={translations.fieldSettings!.fieldTypeOptionIgnoreTooltip}
                >
                    <Checkbox
                        onChange={(e) => {
                            const value = e.target.checked;
                            const updatedFieldAttributes = {
                                displayed: value,
                            };
                            handleFieldChange(row.original.id, updatedFieldAttributes, column.id);
                        }}
                        checked={row.original.displayed}
                        isEditing={!fieldSettingsEditingMode}
                        disabled={row.original.type === fieldTypeOptions['ignore']}
                        error={errorIds.hasOwnProperty(`${row.original.id}-${column.id}`)}
                        isLoading={loadingIds.includes(`${row.original.id}-${column.id}`)}
                    />
                </FieldWrapper>
        },
        {
            accessorKey: 'sorted',
            accessorFn: (row: { sorted: boolean }) => row.sorted ?? false,
            header: translations.fieldSettings!.fieldSettingsListSortedLabel,
            Header: <DataTableHeader text={translations.fieldSettings!.fieldSettingsListSortedLabel} />,
            size: getColumnSize(0.08),
            minSize: tableLayout.MIN_CELL_WIDTH_CHECKBOX,
            maxSize: tableLayout.MAX_CELL_WIDTH,
            sortingFn: 'SortLexicographically',
            Cell: ({ row, column }: { row: MRT_Row<Field>; column: MRT_Column<Field> }) =>
                <FieldWrapper
                    showToolTip={row.original.type === fieldTypeOptions['ignore']}
                    toolTipText={translations.fieldSettings!.fieldTypeOptionIgnoreTooltip}
                >
                    <Checkbox
                        onChange={(e) => {
                            const value = e.target.checked;
                            const updatedFieldAttributes = {
                                sorted: value,
                            };
                            handleFieldChange(row.original.id, updatedFieldAttributes, column.id);
                        }}
                        checked={row.original.sorted}
                        isEditing={!fieldSettingsEditingMode}
                        disabled={row.original.type === fieldTypeOptions['ignore']}
                        error={errorIds.hasOwnProperty(`${row.original.id}-${column.id}`)}
                        isLoading={loadingIds.includes(`${row.original.id}-${column.id}`)}
                    />
                </FieldWrapper>
        },
        {
            accessorKey: 'faceted',
            accessorFn: (row: { faceted: boolean }) => row.faceted ?? false,
            header: translations.fieldSettings!.fieldSettingsListFacetedLabel,
            Header: <DataTableHeader text={translations.fieldSettings!.fieldSettingsListFacetedLabel} />,
            size: getColumnSize(0.08),
            minSize: tableLayout.MIN_CELL_WIDTH_CHECKBOX,
            maxSize: tableLayout.MAX_CELL_WIDTH,
            sortingFn: 'SortLexicographically',
            Cell: ({ row, column }: { row: MRT_Row<Field>; column: MRT_Column<Field> }) =>
                <FieldWrapper
                    showToolTip={row.original.type === fieldTypeOptions['ignore']}
                    toolTipText={translations.fieldSettings!.fieldTypeOptionIgnoreTooltip}
                >
                    <Checkbox
                        onChange={(e) => {
                            const value = e.target.checked;
                            const updatedFieldAttributes = {
                                faceted: value,
                                order: value ? row.original.order : null
                            };
                            handleFieldChange(row.original.id, updatedFieldAttributes, column.id);
                        }}
                        checked={row.original.faceted}
                        isEditing={!fieldSettingsEditingMode}
                        disabled={row.original.type === fieldTypeOptions['ignore']}
                        error={errorIds.hasOwnProperty(`${row.original.id}-${column.id}`)}
                        isLoading={loadingIds.includes(`${row.original.id}-${column.id}`)}
                    />
                </FieldWrapper>
        },
        {
            accessorKey: 'searchable',
            accessorFn: (row: { searchable: boolean }) => row.searchable ?? false,
            header: translations.fieldSettings!.fieldSettingsListSearchableLabel,
            Header: <DataTableHeader text={translations.fieldSettings!.fieldSettingsListSearchableLabel} />,
            size: getColumnSize(0.08),
            minSize: tableLayout.MIN_CELL_WIDTH_CHECKBOX,
            maxSize: tableLayout.MAX_CELL_WIDTH,
            sortingFn: 'SortLexicographically',
            Cell: ({ row, column }: { row: MRT_Row<Field>; column: MRT_Column<Field> }) =>
                <FieldWrapper
                    showToolTip={row.original.type === fieldTypeOptions['ignore']}
                    toolTipText={translations.fieldSettings!.fieldTypeOptionIgnoreTooltip}
                >
                    <Checkbox
                        onChange={(e) => {
                            const value = e.target.checked;
                            const updatedFieldAttributes = {
                                searchable: value,
                            };
                            handleFieldChange(row.original.id, updatedFieldAttributes, column.id);
                        }}
                        checked={row.original.searchable}
                        isEditing={!fieldSettingsEditingMode}
                        disabled={row.original.type === fieldTypeOptions['ignore']}
                        error={errorIds.hasOwnProperty(`${row.original.id}-${column.id}`)}
                        isLoading={loadingIds.includes(`${row.original.id}-${column.id}`)}
                    />
                </FieldWrapper>
        },
        {
            accessorKey: 'displayInRecs',
            accessorFn: (row: { displayInRecs: boolean }) => row.displayInRecs ?? false,
            header: translations.fieldSettings!.fieldSettingsListDisplayInRecsLabel,
            Header: <DataTableHeader text={translations.fieldSettings!.fieldSettingsListDisplayInRecsLabel} />,
            size: getColumnSize(0.08),
            minSize: tableLayout.MIN_CELL_WIDTH_CHECKBOX,
            maxSize: tableLayout.MAX_CELL_WIDTH,
            sortingFn: 'SortLexicographically',
            Cell: ({ row, column }: { row: MRT_Row<Field>; column: MRT_Column<Field> }) =>
                <FieldWrapper
                    showToolTip={row.original.type === fieldTypeOptions['ignore']}
                    toolTipText={translations.fieldSettings!.fieldTypeOptionIgnoreTooltip}
                >
                    <Checkbox
                        onChange={(e) => {
                            const value = e.target.checked;
                            const updatedFieldAttributes = {
                                displayInRecs: value,
                            };
                            handleFieldChange(row.original.id, updatedFieldAttributes, column.id);
                        }}
                        checked={row.original.displayInRecs}
                        isEditing={!fieldSettingsEditingMode}
                        disabled={row.original.type === fieldTypeOptions['ignore']}
                        error={errorIds.hasOwnProperty(`${row.original.id}-${column.id}`)}
                        isLoading={loadingIds.includes(`${row.original.id}-${column.id}`)}
                    />
                </FieldWrapper>
        },
        {
            accessorKey: 'recsFilter',
            accessorFn: (row: { recsFilter: boolean }) => row.recsFilter ?? false,
            header: translations.fieldSettings!.fieldSettingsListRecsFilterLabel,
            Header: <DataTableHeader text={translations.fieldSettings!.fieldSettingsListRecsFilterLabel} />,
            size: getColumnSize(0.08),
            minSize: tableLayout.MIN_CELL_WIDTH_CHECKBOX,
            maxSize: tableLayout.MAX_CELL_WIDTH,
            sortingFn: 'SortLexicographically',
            Cell: ({ row, column }: { row: MRT_Row<Field>; column: MRT_Column<Field> }) =>
                <FieldWrapper
                    showToolTip={row.original.type === fieldTypeOptions['ignore']}
                    toolTipText={translations.fieldSettings!.fieldTypeOptionIgnoreTooltip}
                >
                    <Checkbox
                        onChange={(e) => {
                            const value = e.target.checked;
                            const updatedFieldAttributes = {
                                recsFilter: value,
                            };
                            handleFieldChange(row.original.id, updatedFieldAttributes, column.id);
                        }}
                        checked={row.original.recsFilter}
                        isEditing={!fieldSettingsEditingMode}
                        disabled={row.original.type === fieldTypeOptions['ignore']}
                        error={errorIds.hasOwnProperty(`${row.original.id}-${column.id}`)}
                        isLoading={loadingIds.includes(`${row.original.id}-${column.id}`)}
                    />
                </FieldWrapper>
        }
        // { TODO: Evaluate support for this column in future
        //     accessorKey: 'sensitive',
        //     accessorFn: (row: { sensitive: boolean }) => row.sensitive ?? false,
        //     header: translations.fieldSettings!.fieldSettingsListSensitiveLabel,
        //     Header: () => (
        //         <OptionsHeader>
        //             <Icons.LockOutlined fontSize="small" />
        //             <DataTableHeader text={translations.fieldSettings!.fieldSettingsListSensitiveLabel} />
        //         </OptionsHeader>
        //     ),
        //     size: tableLayout.OPTION_CELL_WIDTH,
        //     minSize: tableLayout.MIN_CELL_WIDTH_CHECKBOX,
        //     maxSize: tableLayout.MAX_CELL_WIDTH,
        //     sortingFn: 'SortLexicographically',
        //     Cell: ({ row, column }: { row: MRT_Row<Field>; column: MRT_Column<Field> }) =>
        //         <FieldWrapper
        //             showToolTip={row.original.type === fieldTypeOptions['ignore']}
        //             toolTipText={translations.fieldSettings!.fieldTypeOptionIgnoreTooltip}
        //         >
        //             <Checkbox
        //                 onChange={(e) => {
        //                     const value = e.target.checked;
        //                     const updatedFieldAttributes = {
        //                         sensitive: value,
        //                     };
        //                     handleFieldChange(row.original.id, updatedFieldAttributes, column.id);
        //                 }}
        //                 checked={row.original.sensitive}
        //                 isEditing={!fieldSettingsEditingMode}
        //                 disabled={
        //                     row.original.type === fieldTypeOptions['ignore']
        //                     || !([
        //                         UserRole.ROLE_SUPERUSER,
        //                         UserRole.ROLE_ANALYST
        //                     ].some((role) => [...orgLevelRoles, ...siteLevelRoles].includes(role)))
        //                 }
        //                 error={errorIds.hasOwnProperty(`${row.original.id}-${column.id}`)}
        //                 isLoading={loadingIds.includes(`${row.original.id}-${column.id}`)}
        //             />
        //         </FieldWrapper>
        // }
    ];

    return (
        <Grid
            container
            spacing={1}
            data-automationtestid='list'
            isEditing={fieldSettingsEditingMode ?? false}
        >
            <DataTable
                data={data}
                columns={columns}
                enableSorting={true}
                autoSortDisabled={true}
                enableGlobalFilter={true}
                enableColumnResizing={true}
                leftPinnedColumns={['name']}
                enableFullScreenToggle={true}
                state={fieldSettingsTableState}
                searchPlaceholder={translations.fieldSettings!.fieldSettingsListSearchPlaceholder}
                muiPaginationProps={{ rowsPerPageOptions: [25, 50, 100, 500, 1000] }}
                getTableState={
                    async (activeId, pagination, sorting) =>
                        await appDispatch(setFieldSettingsTableStateAction(activeId, pagination, sorting))
                }
                tooltipTranslations={translations.application!.dataTable}
                onRowClick={
                    () => fieldSettingsEditingMode === null
                        && appDispatch(setFieldSettingsEditingModeAction(false))
                }
                onTableEvent={(_event) => {
                    appDispatch(trackUserflowEventAction(_event.type, _event.attributes));
                }}
            />
        </Grid>
    );
};

export default FieldSettingsList;
