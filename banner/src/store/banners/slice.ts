// PROTOTYPE: new slice for the banner library, modelled on store/badges/slice.ts.
import { Banner, BannerStats, BannerStatsDetail, BannerStatsPeriod, DEFAULT_BANNER_STATS_PERIOD } from '@/models/Banner';
import TableState from '@/models/TableState';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export const MAX_BANNERS = 50;

// The banner page's form (edited / discard) and the list's preview dialog.
type FormState = {
    edited: boolean;
    openDiscardDialog: boolean;
    openPreview: boolean;
};

export type FormAction = { type: 'CLOSE_FORM' }
    | { type: 'FORM_EDITED' }
    | { type: 'FORM_RESETED' }
    | { type: 'OPEN_DISCARD_DIALOG' }
    | { type: 'CLOSE_DISCARD_DIALOG' }
    | { type: 'OPEN_PREVIEW' }
    | { type: 'CLOSE_PREVIEW' };

type BannersState = {
    banners: Array<Banner>;
    currentBanner: Banner | null;
    isLoading: boolean;
    formState: FormState;
    tableState: TableState;
    // The list's Performance columns: numbers by banner id for statsPeriod (null until the first answer, or after
    // a failed request).
    stats: Record<number, BannerStats> | null;
    statsPeriod: BannerStatsPeriod;
    statsLoading: boolean;
    // The Performance drawer: which banner it's open for (null = closed) and its numbers (null while loading, or
    // after a failed request).
    performanceBannerId: number | null;
    performanceDetail: BannerStatsDetail | null;
    performanceLoading: boolean;
};

const initialState: BannersState = {
    banners: [],
    currentBanner: null,
    isLoading: true,
    formState: {
        edited: false,
        openDiscardDialog: false,
        openPreview: false
    },
    tableState: {
        pagination: {
            pageIndex: 0,
            pageSize: 10,
        },
        activeId: null,
        sorting: []
    },
    stats: null,
    statsPeriod: DEFAULT_BANNER_STATS_PERIOD,
    statsLoading: true,
    performanceBannerId: null,
    performanceDetail: null,
    performanceLoading: false,
};

const bannersSlice = createSlice({
    name: 'bannersState',
    initialState,
    reducers: {
        setBanners: (state: BannersState, action: PayloadAction<Array<Banner>>) => ({
            ...state,
            banners: action.payload
        }),
        setCurrentBanner: (state: BannersState, action: PayloadAction<Banner | null>) => ({
            ...state,
            currentBanner: action.payload
        }),
        setIsLoadingState: (state: BannersState, action: PayloadAction<boolean>) => ({
            ...state,
            isLoading: action.payload
        }),
        setTableState: (state: BannersState, action: PayloadAction<Partial<TableState>>) => ({
            ...state,
            tableState: {
                ...state.tableState,
                ...action.payload
            }
        }),
        setStats: (state: BannersState, action: PayloadAction<Record<number, BannerStats> | null>) => ({
            ...state,
            stats: action.payload
        }),
        setStatsPeriod: (state: BannersState, action: PayloadAction<BannerStatsPeriod>) => ({
            ...state,
            statsPeriod: action.payload
        }),
        setStatsLoading: (state: BannersState, action: PayloadAction<boolean>) => ({
            ...state,
            statsLoading: action.payload
        }),
        setPerformanceBannerId: (state: BannersState, action: PayloadAction<number | null>) => ({
            ...state,
            performanceBannerId: action.payload
        }),
        setPerformanceDetail: (state: BannersState, action: PayloadAction<BannerStatsDetail | null>) => ({
            ...state,
            performanceDetail: action.payload
        }),
        setPerformanceLoading: (state: BannersState, action: PayloadAction<boolean>) => ({
            ...state,
            performanceLoading: action.payload
        }),
        setFormState: (state, action: PayloadAction<FormAction>) => {
            switch (action.payload.type) {
                case 'CLOSE_FORM':
                    return {
                        ...state,
                        currentBanner: null,
                        formState: { ...state.formState, edited: false, openDiscardDialog: false }
                    };
                case 'FORM_EDITED':
                    return { ...state, formState: { ...state.formState, edited: true } };
                case 'FORM_RESETED':
                    return { ...state, formState: { ...state.formState, edited: false } };
                case 'OPEN_DISCARD_DIALOG':
                    return { ...state, formState: { ...state.formState, edited: true, openDiscardDialog: true } };
                case 'CLOSE_DISCARD_DIALOG':
                    return { ...state, formState: { ...state.formState, edited: true, openDiscardDialog: false } };
                case 'OPEN_PREVIEW':
                    return { ...state, formState: { ...state.formState, openPreview: true } };
                case 'CLOSE_PREVIEW':
                    // currentBanner is cleared by the dialog once it has faded out.
                    return { ...state, formState: { ...state.formState, openPreview: false } };
                default:
                    return state;
            }
        },
    }
});

export const {
    setBanners,
    setCurrentBanner,
    setIsLoadingState,
    setTableState,
    setFormState,
    setStats,
    setStatsPeriod,
    setStatsLoading,
    setPerformanceBannerId,
    setPerformanceDetail,
    setPerformanceLoading,
} = bannersSlice.actions;

export default bannersSlice;
