import TableState from '@/models/TableState';
import { ProductFilter } from '@/models/ProductFilter';
import { setLocalStorageItem } from '@/utils/localStorage';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

type FormState = {
    openDialog: boolean;
    formType: 'create' | 'edit';
    edited: boolean;
    openDiscardDialog: boolean;
};

export type FormAction = { type: 'OPEN_CREATE_FORM' }
    | { type: 'OPEN_EDIT_FORM' }
    | { type: 'CLOSE_FORM' }
    | { type: 'FORM_EDITED' }
    | { type: 'FORM_RESETED' }
    | { type: 'OPEN_DISCARD_DIALOG' }
    | { type: 'CLOSE_DISCARD_DIALOG' }

type ProductFiltersState = {
    productFilters: ProductFilter[];
    currentProductFilter: ProductFilter | null;
    isLoading: boolean;
    openDiscardDialog: boolean;
    formState: FormState;
    tableState: TableState; 
    dataTransformActiveTabIndex: number;
}

const initialState: ProductFiltersState = {
    productFilters: [],
    currentProductFilter: null,
    isLoading: true,
    openDiscardDialog: false,
    formState: {
        openDialog: false,
        formType: 'create',
        edited: false,
        openDiscardDialog: false
    },
    tableState: {
        pagination: {
            pageIndex: 0,
            pageSize: 10,
        },
        activeId: null,
        sorting: []
    },
    dataTransformActiveTabIndex: 0
};

const productFiltersSlice = createSlice({
    name: 'productFiltersState',
    initialState,
    reducers: {
        setProductFilters: (state, action: PayloadAction<ProductFilter[]>) => {
            return {
                ...state,
                productFilters: action.payload
            };
        },
        setCurrentProductFilter: (state, action: PayloadAction<ProductFilter | null>) => {
            return {
                ...state,
                currentProductFilter: action.payload
            };
        },
        setIsLoadingState: (state, action: PayloadAction<boolean>) => {
            return {
                ...state,
                isLoading: action.payload
            };
        },
        setTableState: (state, action: PayloadAction<TableState>) => {
            const newState = {
                ...state,
                tableState: {
                    activeId: action.payload.activeId,
                    pagination: action.payload.pagination ?? state.tableState.pagination,
                    sorting: action.payload.sorting ?? state.tableState.sorting
                }
            };
            setLocalStorageItem('TableState_ProductFilter', newState.tableState);
            return newState;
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
        setDataTransformActiveTabIndex(state, action: PayloadAction<number>) {
            return {
                ...state,
                dataTransformActiveTabIndex: action.payload
            };
        },
    }
});

export const {
    setProductFilters,
    setCurrentProductFilter,
    setIsLoadingState,
    setTableState,
    setFormState,
    setDataTransformActiveTabIndex
} = productFiltersSlice.actions;

export default productFiltersSlice;
