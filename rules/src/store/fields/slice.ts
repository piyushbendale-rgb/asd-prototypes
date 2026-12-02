import { Field } from '@/models/Field';
import TableState from '@/models/TableState';
import { FieldStats } from '@/models/FieldStats';
import { setLocalStorageItem } from '@/utils/localStorage';
import { FieldSourceType } from '@/enums/field-source-type';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import CursorPaginationState from '@/models/CursorPaginationState';

type FormState = {
    openDialog: boolean;
    formType: 'create' | 'edit';
    edited: boolean;
    openDiscardDialog: boolean;
};

type FilterActionType = 'CREATE_FILTER' | 'EDIT_FILTER' | 'DELETE_FILTER';

export type FieldSettingsChangesStatus = 'SAVING' | 'SAVED' | 'INITIAL';
export type FormAction = { type: 'OPEN_CREATE_FORM' }
    | { type: 'OPEN_EDIT_FORM' }
    | { type: 'CLOSE_FORM' }
    | { type: 'FORM_EDITED' }
    | { type: 'FORM_RESETED' }
    | { type: 'OPEN_DISCARD_DIALOG' }
    | { type: 'CLOSE_DISCARD_DIALOG' };

export type FilterAction = { type: 'CREATE_FILTER_ACTION' } | { type: 'EDIT_FILTER_ACTION' } | { type: 'DELETE_FILTER_ACTION' };

export type FieldsState = {
    fields: Array<number>;
    beaconBoostFields: Array<number>;
    fieldMapByKeyName: { [field: string]: number };
    fieldMapByKeyId: { [field: number]: Field };
    isLoading: boolean;
    isFieldsStateLoading: boolean;
    openDiscardDialog: boolean;
    formState: FormState;
    currentField: Field | null;
    pinnedFilters: Field[];
    smartSortedFilters: Field[];
    filteringActiveTabIndex: number;
    pinnedFiltersTableState: TableState;
    smartSortedFiltersTableState: TableState;
    filterActionType: FilterActionType;
    fieldStats: {
        [field: string]: FieldStats['uniqueValues']
    },
    fieldSettingsTableState: TableState;
    fieldSettingsChangesStatus: FieldSettingsChangesStatus;
    fieldSettingsEditingMode: boolean | null;
    cursorPaginationState: CursorPaginationState;
}

const initialState: FieldsState = {
    fields: [],
    beaconBoostFields: [],
    fieldMapByKeyName: {},
    fieldMapByKeyId: {},
    currentField: null,
    isLoading: true,
    isFieldsStateLoading: true,
    openDiscardDialog: false,
    formState: {
        openDialog: false,
        formType: 'create',
        edited: false,
        openDiscardDialog: false
    },
    pinnedFilters: [],
    smartSortedFilters: [],
    filteringActiveTabIndex: 0,
    pinnedFiltersTableState: {
        //TODO: In future pagination need to set null and handle the table row highlight
        pagination: {
            pageIndex: 0,
            pageSize: 10
        },
        activeId: null,
        sorting: [],
    },
    smartSortedFiltersTableState: {
        //TODO: In future pagination need to set null and handle the table row highlight
        pagination: {
            pageIndex: 0,
            pageSize: 10
        },
        activeId: null,
        sorting: [],
    },
    filterActionType: 'CREATE_FILTER',
    fieldStats: {},
    fieldSettingsTableState: {
        pagination: {
            pageIndex: 0,
            pageSize: 25,
        },
        activeId: null,
        sorting: []
    },
    fieldSettingsChangesStatus: 'INITIAL',
    fieldSettingsEditingMode: null,
    cursorPaginationState: {
        pageSize: 500,
        nextPageToken: null
    }
};

const INTERNAL_FIELDS = [
    '__catch_all',
    '__parent_id',
    '__parent_title',
    '__variant_position',
    '__in_stock',
    '__in_stock_pct',
    '__swatch_options',
    '__standard_options',
    '__all_variants',
    '__parent_image',
    '__origin_timestamp',
    '__selected_options',
    '__item_in_stock'
];

const BEACONBOOST_EXCLUDED_FIELDS = new Set([
    '__bb_avg_buyers_30d',
    '__bb_avg_buyers_60d',
    '__bb_avg_views_30d',
    '__bb_avg_views_60d',
    '__bb_buyers_trend',
    '__bb_views_trend',
]);

const fieldsSlice = createSlice({
    name: 'fieldsState',
    initialState,
    reducers: {
        setFields(state, action: PayloadAction<Array<Field>>) {
            const { beaconBoostFieldsIds, fieldIds, fieldMapByKeyName, fieldMapByKeyId } = action.payload.reduce(
                (acc, field) => {
                    if (INTERNAL_FIELDS.includes(field.key)) return acc;

                    const id = field.id ?? 0;
                    if (field.fieldSource === FieldSourceType.BEACON_BOOST) {
                        if (!BEACONBOOST_EXCLUDED_FIELDS.has(field.key)) {
                            acc.beaconBoostFieldsIds.push(id);
                        }
                    } else {
                        acc.fieldIds.push(id);
                    }
                    acc.fieldMapByKeyName[field.name] = id;
                    acc.fieldMapByKeyId[id] = field;
                    return acc;
                },
                {
                    fieldIds: [] as Array<number>,
                    beaconBoostFieldsIds: [] as Array<number>,
                    fieldMapByKeyName: {} as { [field: string]: number },
                    fieldMapByKeyId: {} as { [field: number]: Field }
                }
            );

            return {
                ...state,
                fields: fieldIds,
                beaconBoostFields: beaconBoostFieldsIds,
                fieldMapByKeyName,
                fieldMapByKeyId
            };
        },
        setCursorPaginationState: (state, action: PayloadAction<{ nextPageToken: string | null }>) => {
            return {
                ...state,
                cursorPaginationState: {
                    ...state.cursorPaginationState,
                    nextPageToken: action.payload.nextPageToken
                }
            };
        },
        setFieldMapByKeyId: (state, action: PayloadAction<{ [field: number]: Field }>) => {
            return {
                ...state,
                fieldMapByKeyId: action.payload
            };
        },
        setCurrentField: (state, action: PayloadAction<Field | null>) => {
            return {
                ...state,
                currentField: action.payload
            };
        },
        setIsLoadingState: (state, action: PayloadAction<boolean>) => {
            return {
                ...state,
                isLoading: action.payload
            };
        },
        setIsFieldsStateLoadingState: (state, action: PayloadAction<boolean>) => {
            return {
                ...state,
                isFieldsStateLoading: action.payload
            };
        },
        setFilters: (state) => {
            const pinnedFilters: Field[] = [];
            const smartSortedFilters: Field[] = [];

            state.fields.forEach((id: number) => {
                const field = state.fieldMapByKeyId[id];
                const { faceted, missing, order } = field;
                if (faceted && !missing) {
                    order !== null ? pinnedFilters.push(field) : smartSortedFilters.push(field);
                }
            });

            pinnedFilters.sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
            smartSortedFilters.sort((a, b) => a.displayName.localeCompare(b.displayName));

            return {
                ...state,
                pinnedFilters,
                smartSortedFilters
            };
        },
        setPinnedFiltersTableState: (state, action: PayloadAction<number | string | null>) => {
            return {
                ...state,
                pinnedFiltersTableState: {
                    ...state.pinnedFiltersTableState,
                    activeId: action.payload
                }
            };
        },
        setSmartSortedFiltersTableState: (state, action: PayloadAction<number | string | null>) => {
            return {
                ...state,
                smartSortedFiltersTableState: {
                    ...state.smartSortedFiltersTableState,
                    activeId: action.payload
                }
            };
        },
        setFormState: (state, action: PayloadAction<FormAction>) => {
            switch (action.payload.type) {
                case 'OPEN_CREATE_FORM':
                    return {
                        ...state,
                        formState: {
                            ...state.formState,
                            openDialog: true,
                            formType: 'create'
                        }
                    };
                case 'OPEN_EDIT_FORM':
                    return {
                        ...state,
                        formState: {
                            ...state.formState,
                            openDialog: true,
                            formType: 'edit'
                        }
                    };
                case 'CLOSE_FORM':
                    return {
                        ...state,
                        formState: {
                            ...state.formState,
                            openDialog: false,
                            edited: false,
                            openDiscardDialog: false
                        }
                    };
                case 'FORM_EDITED':
                    return {
                        ...state,
                        formState: {
                            ...state.formState,
                            edited: true
                        }
                    };
                case 'FORM_RESETED':
                    return {
                        ...state,
                        formState: {
                            ...state.formState,
                            edited: false
                        }
                    };
                case 'OPEN_DISCARD_DIALOG':
                    return {
                        ...state,
                        formState: {
                            ...state.formState,
                            edited: true,
                            openDiscardDialog: true,
                        },
                    };
                case 'CLOSE_DISCARD_DIALOG':
                    return {
                        ...state,
                        formState: {
                            ...state.formState,
                            edited: true,
                            openDiscardDialog: false,
                        },
                    };
                default:
                    return state;
            }
        },
        setFilterActionType: (state, action: PayloadAction<FilterAction>) => {
            switch (action.payload.type) {
                case 'CREATE_FILTER_ACTION':
                    return {
                        ...state,
                        filterActionType: 'CREATE_FILTER'
                    };
                case 'EDIT_FILTER_ACTION':
                    return {
                        ...state,
                        filterActionType: 'EDIT_FILTER'
                    };
                case 'DELETE_FILTER_ACTION':
                    return {
                        ...state,
                        filterActionType: 'DELETE_FILTER'
                    };
                default:
                    return state;
            }
        },
        setFilteringActiveTabIndex(state, action: PayloadAction<number>) {
            return {
                ...state,
                filteringActiveTabIndex: action.payload
            };
        },
        setFieldStats: (state, action: PayloadAction<FieldStats>) => {
            return {
                ...state,
                fieldStats: {
                    ...state.fieldStats,
                    [action.payload.field]: action.payload.uniqueValues,
                }
            };
        },
        setFieldSettingsTableState: (state, action: PayloadAction<TableState>) => {
            const newState = {
                ...state,
                fieldSettingsTableState: {
                    activeId: action.payload.activeId,
                    pagination: action.payload.pagination ?? state.fieldSettingsTableState.pagination,
                    sorting: action.payload.sorting ?? state.fieldSettingsTableState.sorting
                }
            };
            setLocalStorageItem('TableState_FieldSettings', newState.fieldSettingsTableState);
            return newState;
        },
        setFieldSettingsChangesStatus: (state, action: PayloadAction<FieldSettingsChangesStatus>) => {
            const newState = {
                ...state,
                fieldSettingsChangesStatus: action.payload
            };
            return newState;
        },
        setFieldSettingsEditingMode: (state, action: PayloadAction<boolean | null>) => {
            return {
                ...state,
                fieldSettingsEditingMode: action.payload
            };
        },
    },
});

export const {
    setFields,
    setFieldMapByKeyId,
    setIsLoadingState,
    setIsFieldsStateLoadingState,
    setFormState,
    setCurrentField,
    setFilters,
    setFilteringActiveTabIndex,
    setPinnedFiltersTableState,
    setSmartSortedFiltersTableState,
    setFilterActionType,
    setFieldStats,
    setFieldSettingsTableState,
    setFieldSettingsChangesStatus,
    setFieldSettingsEditingMode,
    setCursorPaginationState
} = fieldsSlice.actions;

export default fieldsSlice;
