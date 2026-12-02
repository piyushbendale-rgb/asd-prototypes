import TableState from '@/models/TableState';
import { setLocalStorageItem } from '@/utils/localStorage';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

type SystemStatusState = {
    boostRulesTableState: TableState;
    contextualGroupingsTableState: TableState;
    globalExclusionsTableState: TableState;
    inactiveProductsTableState: TableState;
};

const initialState: SystemStatusState = {
    boostRulesTableState: {
        pagination: {
            pageIndex: 0,
            pageSize: 10,
        },
        activeId: null,
        sorting: []
    },
    contextualGroupingsTableState: {
        pagination: {
            pageIndex: 0,
            pageSize: 10,
        },
        activeId: null,
        sorting: []
    },
    globalExclusionsTableState: {
        pagination: {
            pageIndex: 0,
            pageSize: 10,
        },
        activeId: null,
        sorting: []
    },
    inactiveProductsTableState: {
        pagination: {
            pageIndex: 0,
            pageSize: 10,
        },
        activeId: null,
        sorting: []
    },
};

const systemStatusSlice = createSlice({
    name: 'personalizationSettingsSystemStatusState',
    initialState,
    reducers: {
        setBoostRulesTableState: (state, action: PayloadAction<TableState>) => {
            const newState = {
                ...state,
                boostRulesTableState: {
                    activeId: action.payload.activeId,
                    pagination: action.payload.pagination ?? state.boostRulesTableState.pagination,
                    sorting: action.payload.sorting ?? state.boostRulesTableState.sorting
                }
            };
            setLocalStorageItem('TableState_PersonalizationSettings_StatusBoostRuleTable', newState.boostRulesTableState);
            return newState;
        },
        setContextualGroupingsTableState: (state, action: PayloadAction<TableState>) => {
            const newState = {
                ...state,
                contextualGroupingsTableState: {
                    activeId: action.payload.activeId,
                    pagination: action.payload.pagination ?? state.contextualGroupingsTableState.pagination,
                    sorting: action.payload.sorting ?? state.contextualGroupingsTableState.sorting
                }
            };
            setLocalStorageItem('TableState_PersonalizationSettings_StatusContextualGroupingsTable', newState.contextualGroupingsTableState);
            return newState;
        },
        setGlobalExclusionsTableState: (state, action: PayloadAction<TableState>) => {
            const newState = {
                ...state,
                globalExclusionsTableState: {
                    activeId: action.payload.activeId,
                    pagination: action.payload.pagination ?? state.globalExclusionsTableState.pagination,
                    sorting: action.payload.sorting ?? state.globalExclusionsTableState.sorting
                }
            };
            setLocalStorageItem('TableState_PersonalizationSettings_StatusGlobalExclusionsTable', newState.globalExclusionsTableState);
            return newState;
        },
        setInactiveProductsTableState: (state, action: PayloadAction<TableState>) => {
            const newState = {
                ...state,
                inactiveProductsTableState: {
                    activeId: action.payload.activeId,
                    pagination: action.payload.pagination ?? state.inactiveProductsTableState.pagination,
                    sorting: action.payload.sorting ?? state.inactiveProductsTableState.sorting
                }
            };
            setLocalStorageItem('TableState_PersonalizationSettings_StatusInactiveProductsTable', newState.inactiveProductsTableState);
            return newState;
        },
    },
});

export const {
    setBoostRulesTableState,
    setContextualGroupingsTableState,
    setGlobalExclusionsTableState,
    setInactiveProductsTableState,
} = systemStatusSlice.actions;

export default systemStatusSlice;
