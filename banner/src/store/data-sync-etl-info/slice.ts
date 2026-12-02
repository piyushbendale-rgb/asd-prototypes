import TableState from '@/models/TableState';
import { DataSyncInfo } from '@/models/DataSyncInfo';
import { IndexHistory } from '@/models/IndexHistory';
import { setLocalStorageItem } from '@/utils/localStorage';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { ValidateIndexabilityStatusResponse } from '@/models/SiteIndexabilityStatusResponse';

export type ContinueIndexingDialogState = {
    openDialog: boolean
}

export type ForceReIndexDialogState = {
    openDialog: boolean
}

type DataSyncETLInfoState = {
    dataSyncInfo: DataSyncInfo | null
    indexHistory: IndexHistory[],
    dataSyncActiveTabIndex: number,
    copiedCampaignTableState: TableState;
    activeIndexHistory: IndexHistory | null,
    isLoading: boolean;
    isLoadingIndexHistory: boolean;
    tableState: TableState;
    continueIndexingDialogState: ContinueIndexingDialogState;
    forceReIndexDialogState: ForceReIndexDialogState,
    openValidateIndexabilityStatusDialog: boolean;
    validateIndexabilityStatus: ValidateIndexabilityStatusResponse;
}

const initialState: DataSyncETLInfoState = {
    dataSyncInfo: null,
    indexHistory: [],
    isLoading: true,
    isLoadingIndexHistory: true,
    dataSyncActiveTabIndex: 0,
    activeIndexHistory: null,
    tableState: {
        pagination: {
            pageIndex: 0,
            pageSize: 10,
        },
        activeId: null,
        sorting: []
    },
    copiedCampaignTableState: {
        pagination: {
            pageIndex: 0,
            pageSize: 10,
        },
        activeId: null,
        sorting: []
    },
    continueIndexingDialogState: {
        openDialog: false
    },
    forceReIndexDialogState: {
        openDialog: false
    },
    openValidateIndexabilityStatusDialog: false,
    validateIndexabilityStatus: { status: false, steps: [] },
};

const dataSyncEtlInfoSlice = createSlice({
    name: 'dataSyncEtlInfoState',
    initialState,
    reducers: {
        setDataSyncInfo: (state, action: PayloadAction<DataSyncInfo>) => {
            return {
                ...state,
                dataSyncInfo: action.payload
            };
        },
        setIndexHistory: (state, action: PayloadAction<IndexHistory[]>) => {
            return {
                ...state,
                indexHistory: action.payload
            };
        },
        setActiveIndexHistory: (state, action: PayloadAction<IndexHistory>) => {
            return {
                ...state,
                activeIndexHistory: action.payload
            };
        },
        setDataSyncActiveTabIndexState: (state, action: PayloadAction<number>) => {
            return {
                ...state,
                dataSyncActiveTabIndex: action.payload
            };
        },
        setIsLoadingState: (state, action: PayloadAction<boolean>) => {
            return {
                ...state,
                isLoading: action.payload
            };
        },
        setIsLoadingIndexHistory: (state, action: PayloadAction<boolean>) => {
            return {
                ...state,
                isLoadingIndexHistory: action.payload
            };
        },
        setContinueIndexingDialogState: (state, action: PayloadAction<boolean>) => {
            return {
                ...state,
                continueIndexingDialogState: {
                    openDialog: action.payload
                }
            };
        },
        setForceReIndexDialogState: (state, action: PayloadAction<boolean>) => {
            return {
                ...state,
                forceReIndexDialogState: {
                    openDialog: action.payload
                }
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
            setLocalStorageItem('TableState_DataSync', newState.tableState);
            return newState;
        },
        setCopiedCampaignTableState: (state, action: PayloadAction<TableState>) => {
            const newState = {
                ...state,
                copiedCampaignTableState: {
                    activeId: action.payload.activeId,
                    pagination: action.payload.pagination ?? state.copiedCampaignTableState.pagination,
                    sorting: action.payload.sorting ?? state.copiedCampaignTableState.sorting
                }
            };
            setLocalStorageItem('TableState_CopiedCampaign', newState.copiedCampaignTableState);
            return newState;
        },
        setOpenValidateIndexabilityStatusDialog: (state, action: PayloadAction<boolean>) => {
            return {
                ...state,
                openValidateIndexabilityStatusDialog: action.payload
            };
        },
        setValidateIndexabilityStatus: (state, action: PayloadAction<ValidateIndexabilityStatusResponse>) => {
            return {
                ...state,
                validateIndexabilityStatus: action.payload
            };
        },
    }
});

export const {
    setTableState,
    setDataSyncInfo,
    setIndexHistory,
    setIsLoadingState,
    setActiveIndexHistory,
    setIsLoadingIndexHistory,
    setForceReIndexDialogState,
    setCopiedCampaignTableState,
    setDataSyncActiveTabIndexState,
    setContinueIndexingDialogState,
    setOpenValidateIndexabilityStatusDialog,
    setValidateIndexabilityStatus
} = dataSyncEtlInfoSlice.actions;

export default dataSyncEtlInfoSlice;
