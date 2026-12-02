import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { PersonalizedSegmentStats, SegmentStats } from '@/models/PersonalizedSegmentStats';

type PersonalizedSegmentState = {
    isLoading: boolean;
    marketingProviderSegmentStats: PersonalizedSegmentStats[] | null;
    activeTabIndex: number;
}

const initialState: PersonalizedSegmentState = {
    isLoading: true,
    marketingProviderSegmentStats: null,
    activeTabIndex: 1,
};

const personalizedSegmentSlice = createSlice({
    name: 'personalizedSegmentsState',
    initialState,
    reducers: {
        setIsLoadingState: (state: PersonalizedSegmentState, action: PayloadAction<boolean>) => {
            return {
                ...state,
                isLoading: action.payload
            };
        },
        setMarketingProviders: (state: PersonalizedSegmentState, action: PayloadAction<PersonalizedSegmentStats[]>) => {
            return {
                ...state,
                marketingProviderSegmentStats: action.payload
            };
        },
        setMarketingProviderSegmentStats: (state, action: PayloadAction<{ platform: string, stats: SegmentStats[] }>) => {
            const { platform, stats } = action.payload;
            const providerIndex = state.marketingProviderSegmentStats?.findIndex((provider) => provider.platform === platform);
            if (providerIndex !== undefined && providerIndex !== -1) {
                state.marketingProviderSegmentStats![providerIndex].stats = stats;
            }
            return state;
        },
        setActiveTabIndex: (state: PersonalizedSegmentState, action: PayloadAction<number>) => {
            return {
                ...state,
                activeTabIndex: action.payload
            };
        }
    }
});

export const {
    setMarketingProviders,
    setIsLoadingState,
    setMarketingProviderSegmentStats,
    setActiveTabIndex
} = personalizedSegmentSlice.actions;

export default personalizedSegmentSlice;
