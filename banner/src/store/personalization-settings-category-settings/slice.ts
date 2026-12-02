import TableState from '@/models/TableState';
import { FieldMasking } from '@/models/FieldMasking';
import { setLocalStorageItem } from '@/utils/localStorage';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { PersonalizationCategories } from '@/models/PersonalizationCategories';
import { IgnoredCategories } from '@/models/PersonalizationSettingsCategorySettings';

type CategorySettingsState = {
    fieldMasking: FieldMasking;
    ignoredCategories: IgnoredCategories | null;
    categorySettings: PersonalizationCategories[];
    tableState: TableState;
};

const initialState: CategorySettingsState = {
    fieldMasking: {
        read: {
            fields: 'ignoredCategories'
        },
        update: {
            fields: 'ignoredCategories',
            updateMask: 'ignoredCategories'
        }
    },
    ignoredCategories: null,
    categorySettings: [],
    tableState: {
        pagination: {
            pageIndex: 0,
            pageSize: 10,
        },
        activeId: null,
        sorting: []
    }
};

const categorySettingsSlice = createSlice({
    name: 'personalizationSettingsCategorySettingsState',
    initialState,
    reducers: {
        setIgnoredCategories: (state, action: PayloadAction<IgnoredCategories | null>) => {
            return {
                ...state,
                ignoredCategories: action.payload
            };
        },
        setCategorySettings: (state, action: PayloadAction<PersonalizationCategories[]>) => {
            return {
                ...state,
                categorySettings: action.payload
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
            setLocalStorageItem('TableState_PersonalizationSettings_CategorySettingsTable', newState.tableState);
            return newState;
        }
    }
});

export const {
    setCategorySettings,
    setIgnoredCategories,
    setTableState,
} = categorySettingsSlice.actions;

export default categorySettingsSlice;
