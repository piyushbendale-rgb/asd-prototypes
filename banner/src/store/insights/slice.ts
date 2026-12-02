import { setLocalStorageItem } from '@/utils/localStorage';
import { InsightsHubByDay } from '@/models/InsightsHubByDay';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { SearchPerformanceByDay } from '@/models/SearchPerformanceByDay';
import { GoogleAnalyticsInsight } from '@/models/GoogleAnalyticsInsight';
import { CategoryPerformanceByDay } from '@/models/CategoryPerformanceByDay';
import { GoogleAnalyticsDailyRevenue } from '@/models/GoogleAnalyticsDailyRevenue';
import { GoogleAnalyticsInsightProcessed } from '@/models/GoogleAnalyticsInsightProcessed';
import { PersonalizationPerformanceByDay } from '@/models/PersonalizationPerformanceByDay';

export const DEFAULT_REPORTING_PERIOD = 7;

export type ReportingPeriod = number | 'custom';

// A preset stores only its period; the dates are set for a custom range only
export type ReportingDates = {
    period: ReportingPeriod;
    startDate?: string;
    endDate?: string;
    startDateUTC?: string;
    endDateUTC?: string;
};

type InsightsState = {
    isLoading: boolean;
    searchPerformanceByDay: SearchPerformanceByDay | null;
    personalizationPerformanceByDay: PersonalizationPerformanceByDay | null;
    categoryPerformanceByDay: CategoryPerformanceByDay | null;
    isSeachPerformanceByDayLoading: boolean;
    isPersonalizationPerformanceByDayLoading: boolean;
    isCategoryPerformanceByDayLoading: boolean;
    googleAnalyticsInsight: GoogleAnalyticsInsight | null;
    googleAnalyticsInsightProcessed: GoogleAnalyticsInsightProcessed | null;
    googleAnalyticsDailyRevenue: GoogleAnalyticsDailyRevenue[] | null;
    reportingDates: ReportingDates | null;
    insightsHubDates: ReportingDates | null;
    isGoogleAnalyticsInsightLoading: boolean;
    isGoogleAnalyticsDailyRevenueLoading: boolean;
    gooleAnalyticsInsightsCircularLoading: boolean;
    gooleAnalyticsInsightsMarketingPage: boolean;
    encodedAccessToken: string | null;
    errorNote: string | null;
    insightsHubByDay: InsightsHubByDay | null;
    isInsightsHubByDayLoading: boolean;
    isInsightsHubDateRangeLoading: boolean;
}

const initialState: InsightsState = {
    isLoading: true,
    searchPerformanceByDay: null,
    personalizationPerformanceByDay: null,
    categoryPerformanceByDay: null,
    isSeachPerformanceByDayLoading: true,
    isPersonalizationPerformanceByDayLoading: true,
    isCategoryPerformanceByDayLoading: true,
    errorNote: null,
    googleAnalyticsInsight: null,
    googleAnalyticsInsightProcessed: null,
    googleAnalyticsDailyRevenue: null,
    isGoogleAnalyticsInsightLoading: true,
    reportingDates: { period: DEFAULT_REPORTING_PERIOD },
    insightsHubDates: { period: DEFAULT_REPORTING_PERIOD },
    isGoogleAnalyticsDailyRevenueLoading: true,
    gooleAnalyticsInsightsCircularLoading: false,
    gooleAnalyticsInsightsMarketingPage: false,
    encodedAccessToken: null,
    insightsHubByDay: null,
    isInsightsHubByDayLoading: true,
    isInsightsHubDateRangeLoading: false,
};

const insightsSlice = createSlice({
    name: 'insightsState',
    initialState,
    reducers: {
        setSearchPerformanceByDay: (state, action: PayloadAction<InsightsState['searchPerformanceByDay']>) => {
            return {
                ...state,
                searchPerformanceByDay: action.payload
            };
        },
        setPersonalizationPerformanceByDay: (state, action: PayloadAction<InsightsState['personalizationPerformanceByDay']>) => {
            return {
                ...state,
                personalizationPerformanceByDay: action.payload
            };
        },
        setCategoryPerformanceByDay: (state, action: PayloadAction<InsightsState['categoryPerformanceByDay']>) => {
            return {
                ...state,
                categoryPerformanceByDay: action.payload
            };
        },
        setIsSeachPerformanceByDayLoading: (state, action: PayloadAction<boolean>) => {
            return {
                ...state,
                isSeachPerformanceByDayLoading: action.payload
            };
        },
        setIsPersonalizationPerformanceByDayLoading: (state, action: PayloadAction<boolean>) => {
            return {
                ...state,
                isPersonalizationPerformanceByDayLoading: action.payload
            };
        },
        setIsCategoryPerformanceByDayLoading: (state, action: PayloadAction<boolean>) => {
            return {
                ...state,
                isCategoryPerformanceByDayLoading: action.payload
            };
        },
        setGooleAnalyticsInsightsCircularLoading: (state, action: PayloadAction<boolean>) => {
            return {
                ...state,
                gooleAnalyticsInsightsCircularLoading: action.payload
            };
        },
        setGooleAnalyticsInsightsMarketingPage: (state, action: PayloadAction<boolean>) => {
            return {
                ...state,
                gooleAnalyticsInsightsMarketingPage: action.payload
            };
        },
        setGoogleAnalyticsInsight(state, action) {
            return {
                ...state,
                googleAnalyticsInsight: action.payload
            };
        },
        setGoogleAnalyticsInsightProcessed(state, action) {
            return {
                ...state,
                googleAnalyticsInsightProcessed: action.payload
            };
        },
        setGoogleAnalyticsDailyRevenue(state, action) {
            return {
                ...state,
                googleAnalyticsDailyRevenue: action.payload
            };
        },
        setReportingDates: (state, action: PayloadAction<ReportingDates>) => {
            setLocalStorageItem('Reporting_Dates', action.payload);
            return {
                ...state,
                reportingDates: action.payload
            };
        },
        setInsightsHubDates: (state, action: PayloadAction<ReportingDates>) => {
            setLocalStorageItem('InsightsHub_Dates', action.payload);
            return {
                ...state,
                insightsHubDates: action.payload
            };
        },
        setIsGoogleAnalyticsInsightLoading(state, action) {
            return {
                ...state,
                isGoogleAnalyticsInsightLoading: action.payload
            };
        },
        setIsGoogleAnalyticsDailyRevenueLoading(state, action) {
            return {
                ...state,
                isGoogleAnalyticsDailyRevenueLoading: action.payload
            };
        },
        setIsLoadingState: (state, action: PayloadAction<boolean>) => {
            return {
                ...state,
                isLoading: action.payload
            };
        },
        setEncodedAccessToken: (state, action: PayloadAction<string | null>) => {
            return {
                ...state,
                encodedAccessToken: action.payload
            };
        },
        setErrorNote: (state, action: PayloadAction<string | null>) => {
            return {
                ...state,
                errorNote: action.payload
            };
        },
        setInsightsHubByDay: (state, action: PayloadAction<InsightsState['insightsHubByDay']>) => {
            return {
                ...state,
                insightsHubByDay: action.payload
            };
        },
        setIsInsightsHubByDayLoading(state, action: PayloadAction<boolean>) {
            return {
                ...state,
                isInsightsHubByDayLoading: action.payload
            };
        },
        setIsInsightsHubDateRangeLoading(state, action: PayloadAction<boolean>) {
            return {
                ...state,
                isInsightsHubDateRangeLoading: action.payload
            };
        },
    }
});

export const {
    setSearchPerformanceByDay,
    setPersonalizationPerformanceByDay,
    setCategoryPerformanceByDay,
    setIsSeachPerformanceByDayLoading,
    setIsPersonalizationPerformanceByDayLoading,
    setIsCategoryPerformanceByDayLoading,
    setGooleAnalyticsInsightsCircularLoading,
    setGooleAnalyticsInsightsMarketingPage,
    setGoogleAnalyticsInsight,
    setGoogleAnalyticsInsightProcessed,
    setGoogleAnalyticsDailyRevenue,
    setIsGoogleAnalyticsInsightLoading,
    setReportingDates,
    setInsightsHubDates,
    setIsGoogleAnalyticsDailyRevenueLoading,
    setIsLoadingState,
    setEncodedAccessToken,
    setErrorNote,
    setInsightsHubByDay,
    setIsInsightsHubByDayLoading,
    setIsInsightsHubDateRangeLoading
} = insightsSlice.actions;
export default insightsSlice;
