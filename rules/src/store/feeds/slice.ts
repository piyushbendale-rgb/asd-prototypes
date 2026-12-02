import { Feed } from '@/models/Feeds';
import { DataSyncFeed } from '@/models/DataSyncFeed';
import { FeedFormatType } from '@/enums/feed-format-type';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import CursorPaginationState from '@/models/CursorPaginationState';

export type IndexingOperationTypes = 'UPDATE_INDEX' | 'UPDATE_INDEX_FULL' | 'SKIP_REGEN' | 'SKIP_VERSIONING' | 'STOP_INDEX' | 'FORCE_INDEX' | 'CANCEL_VALIDATION'

export type FeedsState = {
    feeds: Feed[],
    firstFeed: Feed,
    dataSyncFeed: DataSyncFeed,
    isLoading: boolean,
    isSiteIndexedAlready: boolean,
    IfAtDataSyncPage: boolean,
    ifDataSourceOverrided: boolean,
    dataSourcesConnected: Array<FeedFormatType>;
    openDataSourceDialog: boolean;
    scheduleInfo: Array<{ value: number, schedule: string }>
    cursorPaginationState: CursorPaginationState;
}

const initialState: FeedsState = {
    feeds: [],
    firstFeed: {} as Feed,
    dataSyncFeed: {} as DataSyncFeed,
    isLoading: true,
    isSiteIndexedAlready: false,
    IfAtDataSyncPage: false,
    ifDataSourceOverrided: false,
    dataSourcesConnected: [],
    openDataSourceDialog: false,
    scheduleInfo: [],
    cursorPaginationState: {
        pageSize: 500,
        nextPageToken: null
    }
};

const feedsSlice = createSlice({
    name: 'feedsState',
    initialState,
    reducers: {
        setFeeds: (state, action: PayloadAction<Feed[]>) => {
            return {
                ...state,
                feeds: action.payload
            };
        },
        setFirstFeed: (state, action: PayloadAction<Feed & DataSyncFeed>) => {
            return {
                ...state,
                firstFeed: {
                    websiteId: action.payload.websiteId,
                    format: action.payload.format,
                    updateIntervalMinutes: action.payload.updateIntervalMinutes,
                    allowedIndexRetryCount: action.payload.allowedIndexRetryCount,
                    streamingMode: action.payload.streamingMode,
                    authType: action.payload.authType,
                    boostFunctions: action.payload.boostFunctions,
                    boostQuery: action.payload.boostQuery,
                    currentIndexRetryCount: action.payload.currentIndexRetryCount,
                    customParser: action.payload.customParser,
                    enableAutoComplete: action.payload.enableAutoComplete,
                    enableDidYouMean: action.payload.enableDidYouMean,
                    enableElevation: action.payload.enableElevation,
                    enableMerchandising: action.payload.enableMerchandising,
                    encoding: action.payload.encoding,
                    formatConfig: action.payload.formatConfig,
                    indexName: action.payload.indexName,
                    indexTimeSlot: action.payload.indexTimeSlot,
                    key: action.payload.key,
                    merchandisingEnabled: action.payload.merchandisingEnabled,
                    name: action.payload.name,
                    password: action.payload.password,
                    phraseFields: action.payload.phraseFields,
                    schemaVersion: action.payload.schemaVersion,
                    shopifyElevatedToken: action.payload.shopifyElevatedToken,
                    sort: action.payload.sort,
                    triggerFeedUpdate: action.payload.triggerFeedUpdate,
                    updateUrl: action.payload.updateUrl,
                    url: action.payload.url,
                    username: action.payload.username,
                    id: action.payload.id,
                },
                dataSyncFeed: {
                    lastIndexed: action.payload.lastIndexed,
                    indexStatus: action.payload.indexStatus,
                    nextIndexTime: action.payload.nextIndexTime,
                    validationStatus: action.payload.validationStatus,
                    indexHintMessage: action.payload.indexHintMessage,
                    indexErrorMessage: action.payload.indexErrorMessage,
                    activeIndexVersion: action.payload.activeIndexVersion,
                    executionMode: action.payload.executionMode,
                    id: action.payload.id
                },
                isSiteIndexedAlready: action.payload.indexStatus === null
                    && action.payload.lastIndexed === null
                    && action.payload.nextIndexTime === null
                    && action.payload.updateIntervalMinutes === null
                    ? true : state.isSiteIndexedAlready
            };
        },
        setDataSyncFeed: (state, action: PayloadAction<DataSyncFeed>) => {
            return {
                ...state,
                dataSyncFeed: {
                    lastIndexed: action.payload.lastIndexed,
                    indexStatus: action.payload.indexStatus,
                    nextIndexTime: action.payload.nextIndexTime,
                    validationStatus: action.payload.validationStatus,
                    indexHintMessage: action.payload.indexHintMessage,
                    indexErrorMessage: action.payload.indexErrorMessage,
                    activeIndexVersion: action.payload.activeIndexVersion,
                    executionMode: action.payload.executionMode,
                    id: action.payload.id
                }
            };
        },
        setIsLoadingState: (state, action: PayloadAction<boolean>) => {
            return {
                ...state,
                isLoading: action.payload
            };
        },
        setIsSiteIndexedAlready: (state, action: PayloadAction<boolean>) => {
            return {
                ...state,
                isSiteIndexedAlready: action.payload
            };
        },
        SetIfAtDataSyncPage: (state, action: PayloadAction<boolean>) => {
            return {
                ...state,
                IfAtDataSyncPage: action.payload
            };
        },
        setIfAtDataSourceOverrided: (state, action: PayloadAction<boolean>) => {
            return {
                ...state,
                ifDataSourceOverrided: action.payload
            };
        },
        setDataSourcesConnected: (state, action: PayloadAction<FeedFormatType>) => {
            return {
                ...state,
                dataSourcesConnected: [...state.dataSourcesConnected, action.payload]
            };
        },
        setOpenDataSourceDialog: (state, action: PayloadAction<boolean>) => {
            return {
                ...state,
                openDataSourceDialog: action.payload
            };
        },
        setScheduleInfo: (state, action: PayloadAction<Array<{ value: number, schedule: string }>>) => {
            return {
                ...state,
                scheduleInfo: action.payload?.sort((a, b) => a.value - b.value)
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
    }
});

export const {
    setFeeds,
    setFirstFeed,
    setIsLoadingState,
    setIsSiteIndexedAlready,
    setDataSourcesConnected,
    setOpenDataSourceDialog,
    SetIfAtDataSyncPage,
    setIfAtDataSourceOverrided,
    setDataSyncFeed,
    setScheduleInfo,
    setCursorPaginationState
} = feedsSlice.actions;

export default feedsSlice;
