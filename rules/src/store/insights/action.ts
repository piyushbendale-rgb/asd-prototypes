import dayjs from 'dayjs';
import { AppThunk } from '@/store';
import { isEmpty } from '@/utils/object';
import { getUTCDateRangeByPeriod } from '@/utils/date';
import { AxiosError } from '@/services/api/http/types';
import { ExternalAuthStatus } from '@/enums/external-auth-status';
import { handleErrorAction } from '@/store/responseHandling/action';
import FeaturePermissionName from '@/enums/feature-permission-name';
import { ExternalConnectorTypes } from '@/enums/external-connector-types';
import { GoogleAnalyticsInsightProcessed } from '@/models/GoogleAnalyticsInsightProcessed';
import GoogleAnalyticsInsightsImpactType from '@/enums/google-analytics-insights-impact-type';
import { GoogleAnalyticsInsightsErrorType } from '@/enums/google-analytics-insights-error-type';
import { getGoogleAnalyticsSettingsV2Action } from '@/store/google-analytics-settings-v2/action';
import { getProvidersAction, refreshExpiredTokenAction } from '@/store/external-authorizations/action';
import GoogleAnalyticsInsightsVisitsSearchType from '@/enums/google-analytics-insights-visits-search-type';
import { getCategoryPerformanceByDay, getGoogleAnalyticsAudience, getGoogleAnalyticsDailyRevenue, getGoogleAnalyticsInsight, getInsightsHubByDay, getPersonalizationPerformanceByDay, getSearchPerformanceByDay } from '@/services/api/insights';
import { setIsLoadingState, setCategoryPerformanceByDay, setGoogleAnalyticsInsight, setGoogleAnalyticsInsightProcessed, setReportingDates, setIsCategoryPerformanceByDayLoading, setIsGoogleAnalyticsInsightLoading, setIsPersonalizationPerformanceByDayLoading, setIsSeachPerformanceByDayLoading, setPersonalizationPerformanceByDay, setSearchPerformanceByDay, setGoogleAnalyticsDailyRevenue, setIsGoogleAnalyticsDailyRevenueLoading, setGooleAnalyticsInsightsCircularLoading, setGooleAnalyticsInsightsMarketingPage, setEncodedAccessToken, setErrorNote, setIsInsightsHubByDayLoading, setIsInsightsHubDateRangeLoading, setInsightsHubByDay, setInsightsHubDates, ReportingPeriod, DEFAULT_REPORTING_PERIOD } from '@/store/insights/slice';

const GOOGLE_ANALYTICS_READONLY_SCOPE = 'https://www.googleapis.com/auth/analytics.readonly';

export const toggleIsSeachPerformanceByDayLoading = (isLoading: boolean) =>
    (dispatch: any) => {
        dispatch(setIsSeachPerformanceByDayLoading(isLoading));
    };

export const toggleIsPersonalizationPerformanceByDayLoading = (isLoading: boolean) =>
    (dispatch: any) => {
        dispatch(setIsPersonalizationPerformanceByDayLoading(isLoading));
    };

export const toggleIsCategoryPerformanceByDayLoading = (isLoading: boolean) =>
    (dispatch: any) => {
        dispatch(setIsCategoryPerformanceByDayLoading(isLoading));
    };

export const toggleGooleAnalyticsInsightsCircularLoading = (isLoading: boolean) =>
    (dispatch: any) => {
        dispatch(setGooleAnalyticsInsightsCircularLoading(isLoading));
    };

export const setEncodedAccessTokenAction = (accessToken: string | null) =>
    (dispatch: any) => {
        dispatch(setEncodedAccessToken(accessToken));
    };

export const toggleGooleAnalyticsInsightsMarketingPage = (isLoading: boolean) =>
    (dispatch: any) => {
        dispatch(setGooleAnalyticsInsightsMarketingPage(isLoading));
    };

export const toggleIsInsightsHubByDayLoading = (isLoading: boolean) =>
    (dispatch: any) => {
        dispatch(setIsInsightsHubByDayLoading(isLoading));
    };

export const toggleIsInsightsHubDateRangeLoading = (isLoading: boolean) =>
    (dispatch: any) => {
        dispatch(setIsInsightsHubDateRangeLoading(isLoading));
    };

export const setErrorNoteAction = (errorNote: string | null) =>
    (dispatch: any) => {
        dispatch(setErrorNote(errorNote));
    };

export const setReportingDatesAction = (startDate?: string, endDate?: string, period: ReportingPeriod = DEFAULT_REPORTING_PERIOD): AppThunk =>
    (dispatch: any) => {

        // A preset stores only its period; its dates are worked out when the reports are requested
        if (period !== 'custom') {
            dispatch(setReportingDates({ period }));
            return;
        }
        dispatch(setReportingDates({
            period,
            startDate: startDate,
            endDate: endDate,
            startDateUTC: startDate ? dayjs.utc(startDate).format('YYYY-MM-DD') : '',
            endDateUTC: endDate ? dayjs.utc(endDate).format('YYYY-MM-DD') : '',
        }));
    };

export const setInsightsHubDatesAction = (startDate?: string, endDate?: string, period: ReportingPeriod = DEFAULT_REPORTING_PERIOD): AppThunk =>
    (dispatch: any) => {
        // A preset stores only its period; its dates are worked out when the reports are requested
        if (period !== 'custom') {
            dispatch(setInsightsHubDates({ period }));
            return;
        }
        dispatch(setInsightsHubDates({
            period,
            startDate: startDate,
            endDate: endDate,
            startDateUTC: startDate ? dayjs.utc(startDate).format('YYYY-MM-DD') : '',
            endDateUTC: endDate ? dayjs.utc(endDate).format('YYYY-MM-DD') : '',
        }));
    };

export const setDateUpdateAction = (): AppThunk =>
    async (dispatch: any, getState: any) => {
        dispatch(toggleGooleAnalyticsInsightsCircularLoading(true));
        const { featurePermissionsState: { featurePermissions } } = getState();
        try {
            await Promise.all([
                dispatch(getSearchPerformanceByDayAction()),
                dispatch(getCategoryPerformanceByDayAction()),
                dispatch(getGoogleAnalyticsInsightAction()),
                //TODO: Find a way to call it after encoded token is refreshed onces
                dispatch(getGoogleAnalyticsDailyRevenueAction()),
                featurePermissions[FeaturePermissionName.PERSONALIZATION_GENERATOR]
                    ? dispatch(getPersonalizationPerformanceByDayAction())
                    : Promise.resolve(),
            ]);
        } finally {
            dispatch(toggleGooleAnalyticsInsightsCircularLoading(false));
        }
    };

export const setInsightsHubDateUpdateAction = (): AppThunk =>
    async (dispatch: any) => {
        dispatch(toggleIsInsightsHubDateRangeLoading(true));
        try {
            await dispatch(getInsightsHubByDayAction());
        } finally {
            dispatch(toggleIsInsightsHubDateRangeLoading(false));
        }
    };

export const toggleIsLoadingAction = (isLoading: boolean) =>
    (dispatch: any) => {
        dispatch(setIsLoadingState(isLoading));
    };

export const getSearchPerformanceByDayAction = (): AppThunk =>
    async (dispatch, getState) => {
        const {
            websitesState: { selectedWebsite: { siteId, currencyCode } },
            insightsState: { reportingDates }
        } = getState();
        let startDate = reportingDates?.startDateUTC ?? '';
        let endDate = reportingDates?.endDateUTC ?? '';
        if (reportingDates?.period !== 'custom') {
            ({ startDate, endDate } = getUTCDateRangeByPeriod(reportingDates?.period ?? DEFAULT_REPORTING_PERIOD));
        }
        try {
            const response = await getSearchPerformanceByDay({ siteId, startDate, endDate, ...(currencyCode ? { currency: currencyCode } : {}) });
            if (response.status === 200) {
                dispatch(setSearchPerformanceByDay(response.data.data));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        } finally {
            dispatch(toggleIsSeachPerformanceByDayLoading(false));
        }
    };

export const getPersonalizationPerformanceByDayAction = (): AppThunk =>
    async (dispatch, getState) => {
        const {
            websitesState: { selectedWebsite: { siteId, currencyCode } },
            insightsState: { reportingDates } }
            = getState();
        let startDate = reportingDates?.startDateUTC ?? '';
        let endDate = reportingDates?.endDateUTC ?? '';
        if (reportingDates?.period !== 'custom') {
            ({ startDate, endDate } = getUTCDateRangeByPeriod(reportingDates?.period ?? DEFAULT_REPORTING_PERIOD));
        }
        try {
            const response = await getPersonalizationPerformanceByDay({ siteId, startDate, endDate, ...(currencyCode ? { currency: currencyCode } : {}) });
            if (response.status === 200) {
                dispatch(setPersonalizationPerformanceByDay(response.data.data));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        } finally {
            dispatch(toggleIsPersonalizationPerformanceByDayLoading(false));
        }
    };

export const getCategoryPerformanceByDayAction = (): AppThunk =>
    async (dispatch, getState) => {
        const {
            websitesState: { selectedWebsite: { siteId, currencyCode } }
            , insightsState: { reportingDates }
        } = getState();
        let startDate = reportingDates?.startDateUTC ?? '';
        let endDate = reportingDates?.endDateUTC ?? '';
        if (reportingDates?.period !== 'custom') {
            ({ startDate, endDate } = getUTCDateRangeByPeriod(reportingDates?.period ?? DEFAULT_REPORTING_PERIOD));
        }
        try {
            const response = await getCategoryPerformanceByDay({ siteId, startDate, endDate, ...(currencyCode ? { currency: currencyCode } : {}) });
            if (response.status === 200) {
                dispatch(setCategoryPerformanceByDay(response.data.data));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        } finally {
            dispatch(toggleIsCategoryPerformanceByDayLoading(false));
        }
    };

export const getGoogleAnalyticsInsightAction = (): AppThunk =>
    async (dispatch, getState) => {
        const { insightsState: { reportingDates } } = getState();
        let startDate = reportingDates?.startDateUTC ?? '';
        let endDate = reportingDates?.endDateUTC ?? '';
        if (reportingDates?.period !== 'custom') {
            ({ startDate, endDate } = getUTCDateRangeByPeriod(reportingDates?.period ?? DEFAULT_REPORTING_PERIOD));
        }

        try {
            let { googleAnalyticsSettingsV2State: { googleAnalyticsSettingsV2 }, insightsState: { encodedAccessToken } } = getState();

            if (!googleAnalyticsSettingsV2?.propertyId) {
                await dispatch(getGoogleAnalyticsSettingsV2Action());
            }

            let { externalAuthorizationsState: { providers } } = getState();

            if (!encodedAccessToken || isEmpty(providers)) {
                await dispatch(getProvidersAction(ExternalConnectorTypes.GOOGLE_ANALYTICS));
            }

            ({ externalAuthorizationsState: { providers } } = getState());

            if (providers[ExternalConnectorTypes.GOOGLE_ANALYTICS]?.credentials?.scope && !providers[ExternalConnectorTypes.GOOGLE_ANALYTICS]?.credentials?.scope.split(' ').includes(GOOGLE_ANALYTICS_READONLY_SCOPE)) {
                return dispatch(setErrorNoteAction(GoogleAnalyticsInsightsErrorType.GA_INCORRECT_SCOPES));
            }

            // Check GA Provider Authorization Status
            if (providers[ExternalConnectorTypes.GOOGLE_ANALYTICS]?.status !== ExternalAuthStatus.AUTHORIZED && !isEmpty(providers)) {
                return dispatch(setErrorNoteAction(GoogleAnalyticsInsightsErrorType.GA_AUTHORIZATION_FAILED));
            }

            if (providers[ExternalConnectorTypes.GOOGLE_ANALYTICS]?.status === ExternalAuthStatus.AUTHORIZED
                && providers[ExternalConnectorTypes.GOOGLE_ANALYTICS]?.authId
            ) {
                await dispatch(refreshExpiredTokenAction(providers[ExternalConnectorTypes.GOOGLE_ANALYTICS]?.authId));
            }

            ({ googleAnalyticsSettingsV2State: { googleAnalyticsSettingsV2 }, insightsState: { encodedAccessToken } } = getState());


            if (!googleAnalyticsSettingsV2 && providers[ExternalConnectorTypes.GOOGLE_ANALYTICS]) {
                return dispatch(setErrorNoteAction(GoogleAnalyticsInsightsErrorType.GA_CONFIG_NOT_FOUND));
            }

            if (!googleAnalyticsSettingsV2?.propertyId && providers[ExternalConnectorTypes.GOOGLE_ANALYTICS]) {
                return dispatch(setErrorNoteAction(GoogleAnalyticsInsightsErrorType.GA_PROPERTY_ID_REQUIRED));
            }

            if (!googleAnalyticsSettingsV2?.audience && providers[ExternalConnectorTypes.GOOGLE_ANALYTICS]) {
                return dispatch(setErrorNoteAction(GoogleAnalyticsInsightsErrorType.GA_AUDIENCE_NOT_SET));
            }

            if (encodedAccessToken && googleAnalyticsSettingsV2?.propertyId) {
                await getGoogleAnalyticsAudience({ accessToken: encodedAccessToken, property: googleAnalyticsSettingsV2?.propertyId });
            }

            if (!encodedAccessToken) {
                // Show Marketing Page
            }

            dispatch(setErrorNoteAction(null));
            const googleAnalyticsAccessToken: string = encodedAccessToken ?? '';
            if (!googleAnalyticsSettingsV2?.propertyId
                || !googleAnalyticsAccessToken
                || googleAnalyticsAccessToken.trim() === '') {
                dispatch(toggleGooleAnalyticsInsightsMarketingPage(true));
                return;
            }
            const response = await getGoogleAnalyticsInsight(
                googleAnalyticsSettingsV2?.propertyId ?? '',
                {
                    startDate,
                    endDate,
                    accessToken: googleAnalyticsAccessToken,
                    audience: googleAnalyticsSettingsV2?.audience
                }
            );
            if (response.status === 200) {
                const parsed = Object.values(response.data.data).reduce(
                    (acc: any, data: any) => {

                        if (data.length < 2) {
                            return dispatch(setErrorNoteAction(GoogleAnalyticsInsightsErrorType.GA_AUDIENCE_NOT_DETECTED));
                        }

                        const metrics = {
                            visits: Number(data.sessions),
                            transactions: Number(data.transactions),
                            transactionRevenue: Number(data.purchaseRevenue),
                            revenuePerTransaction: Number(data.revenuePerTransaction),
                            transactionRevenuePerVisit: Number(data.transactionRevenuePerVisit),
                            conversionRate: Number(data.sessions) > 0 ? (Number(data.transactions) / Number(data.sessions)) * 100 : 0,
                        };

                        if (data.searchUsed === GoogleAnalyticsInsightsVisitsSearchType.WITH_SITE_SEARCH) {
                            acc.visitsWithSiteSearch = metrics;
                        } else {
                            acc.visitsWithoutSiteSearch = metrics;
                        }

                        return acc;
                    },
                    {
                        visitsWithSiteSearch: {},
                        visitsWithoutSiteSearch: {},
                    }
                );

                const { visitsWithSiteSearch: withSearch, visitsWithoutSiteSearch: withoutSearch } = parsed;

                // TOTALS
                const totalVisits = withSearch.visits + withoutSearch.visits;
                const totalOrders = withSearch.transactions + withoutSearch.transactions;
                const totalRevenue = withSearch.transactionRevenue + withoutSearch.transactionRevenue;

                const googleAnalyticsInsight: GoogleAnalyticsInsightProcessed = {
                    // VISITS
                    visitsWithSearch: withSearch.visits ?? 0,
                    visitsWithoutSearch: withoutSearch.visits ?? 0,
                    visitsImpactPercent: totalVisits ? (withSearch.visits ?? 0) / totalVisits * 100 : 0,

                    // ORDERS
                    ordersWithSearch: withSearch.transactions ?? 0,
                    ordersWithoutSearch: withoutSearch.transactions ?? 0,
                    ordersImpactPercent: totalOrders ? (withSearch.transactions ?? 0) / totalOrders * 100 : 0,

                    // REVENUE
                    revenueWithSearch: withSearch.transactionRevenue ?? 0,
                    revenueWithoutSearch: withoutSearch.transactionRevenue ?? 0,
                    revenueImpactPercent: totalRevenue ? (withSearch.transactionRevenue ?? 0) / totalRevenue * 100 : 0,

                    // AVERAGE ORDER VALUE
                    averageOrderValueWithSearch: withSearch.revenuePerTransaction ?? 0,
                    averageOrderValueWithoutSearch: withoutSearch.revenuePerTransaction ?? 0,
                    averageOrderValueImpactMultiplier: (withoutSearch.revenuePerTransaction ?? 0) > 0 ? ((withSearch.revenuePerTransaction ?? 0) / (withoutSearch.revenuePerTransaction ?? 0) - 0) : 0,
                    averageOrderValueImpactType:
                        (withSearch.revenuePerTransaction ?? 0) > (withoutSearch.revenuePerTransaction ?? 0)
                            ? GoogleAnalyticsInsightsImpactType.MORE
                            : (withSearch.revenuePerTransaction ?? 0) < (withoutSearch.revenuePerTransaction ?? 0)
                                ? GoogleAnalyticsInsightsImpactType.LESS
                                : GoogleAnalyticsInsightsImpactType.EQUAL,

                    // REVENUE PER VISIT
                    revenuePerVisitWithSearch: withSearch.transactionRevenuePerVisit ?? 0,
                    revenuePerVisitWithoutSearch: withoutSearch.transactionRevenuePerVisit ?? 0,
                    revenuePerVisitImpactMultiplier: (withoutSearch.transactionRevenuePerVisit ?? 0) > 0 ? (withSearch.transactionRevenuePerVisit ?? 0) / (withoutSearch.transactionRevenuePerVisit ?? 0) : 0,
                    revenuePerVisitImpactType:
                        (withSearch.transactionRevenuePerVisit ?? 0) > (withoutSearch.transactionRevenuePerVisit ?? 0)
                            ? GoogleAnalyticsInsightsImpactType.MORE
                            : (withSearch.transactionRevenuePerVisit ?? 0) < (withoutSearch.transactionRevenuePerVisit ?? 0)
                                ? GoogleAnalyticsInsightsImpactType.LESS
                                : GoogleAnalyticsInsightsImpactType.EQUAL,

                    // CONVERSION RATE
                    conversionRateWithSearch: withSearch.conversionRate ?? 0,
                    conversionRateWithoutSearch: withoutSearch.conversionRate ?? 0,
                    conversionRateImpactMultiplier: (withoutSearch.conversionRate ?? 0) > 0 ? (withSearch.conversionRate ?? 0) / (withoutSearch.conversionRate ?? 0) : 0,
                    conversionRateImpactType:
                        (withSearch.conversionRate ?? 0) > (withoutSearch.conversionRate ?? 0)
                            ? GoogleAnalyticsInsightsImpactType.MORE
                            : (withSearch.conversionRate ?? 0) < (withoutSearch.conversionRate ?? 0)
                                ? GoogleAnalyticsInsightsImpactType.LESS
                                : GoogleAnalyticsInsightsImpactType.EQUAL,

                    // VALUABLE RATE
                    valuableRateValue:
                        (withoutSearch.conversionRate ?? 0) > 0 && (withoutSearch.revenuePerTransaction ?? 0) > 0
                            ? ((withSearch.conversionRate ?? 0) / (withoutSearch.conversionRate ?? 0)) *
                            ((withSearch.revenuePerTransaction ?? 0) / (withoutSearch.revenuePerTransaction ?? 0))
                            : 0,

                    valuableRateImpactType:
                        (withoutSearch.conversionRate ?? 0) > 0 && (withoutSearch.revenuePerTransaction ?? 0) > 0
                            ? (((withSearch.conversionRate ?? 0) / (withoutSearch.conversionRate ?? 0)) *
                                ((withSearch.revenuePerTransaction ?? 0) / (withoutSearch.revenuePerTransaction ?? 0))) === 1
                                ? GoogleAnalyticsInsightsImpactType.EQUAL
                                : (((withSearch.conversionRate ?? 0) / (withoutSearch.conversionRate ?? 0)) *
                                    ((withSearch.revenuePerTransaction ?? 0) / (withoutSearch.revenuePerTransaction ?? 0))) > 1
                                    ? GoogleAnalyticsInsightsImpactType.MORE
                                    : GoogleAnalyticsInsightsImpactType.LESS
                            : GoogleAnalyticsInsightsImpactType.EQUAL,

                    // IMPACT METRICS
                    impactPercentVisits: totalVisits ? (withSearch.visits ?? 0) / totalVisits * 100 : 0,
                    impactPercentRevenue: totalRevenue ? (withSearch.transactionRevenue ?? 0) / totalRevenue * 100 : 0,
                    impactPercentOrders: totalOrders ? (withSearch.transactions ?? 0) / totalOrders * 100 : 0,
                    impactMultiplierAOV: (withoutSearch.revenuePerTransaction ?? 0) > 0
                        ? (withSearch.revenuePerTransaction ?? 0) / (withoutSearch.revenuePerTransaction ?? 0)
                        : 0,
                    impactMultiplierRPV: (withoutSearch.transactionRevenuePerVisit ?? 0) > 0
                        ? (withSearch.transactionRevenuePerVisit ?? 0) / (withoutSearch.transactionRevenuePerVisit ?? 0)
                        : 0,
                    impactMultiplierCR: (withoutSearch.conversionRate ?? 0) > 0
                        ? (withSearch.conversionRate ?? 0) / (withoutSearch.conversionRate ?? 0)
                        : 0,
                };
                dispatch(setGoogleAnalyticsInsight(response.data.data));
                dispatch(setGoogleAnalyticsInsightProcessed(googleAnalyticsInsight));
            }
        } catch (err) {
            const error = err as AxiosError;
            const errorType = error?.response?.data?.type || '';
            return dispatch(
                errorType.includes('audience/incorrectMembershipDuration')
                    ? setErrorNoteAction(GoogleAnalyticsInsightsErrorType.GA_AUDIENCE_NOT_DETECTED)
                    : errorType.includes('audience/audienceNotFound')
                        ? setErrorNoteAction(GoogleAnalyticsInsightsErrorType.GA_AUDIENCE_NAME_INCORRECT)
                        : errorType.includes('refreshToken/expired')
                            ? setErrorNoteAction(GoogleAnalyticsInsightsErrorType.GA_AUTHORIZATION_FAILED)
                            : errorType.includes('googleAnalytics/insufficientPermission')
                                ? setErrorNoteAction(GoogleAnalyticsInsightsErrorType.GA_AUDIENCE_NAME_INCORRECT)
                                : errorType.includes('audience/incorrectIncludeScope')
                                    ? setErrorNoteAction(GoogleAnalyticsInsightsErrorType.GA_AUDIENCE_SCOPE_INCORRECT)
                                    : handleErrorAction({ error: err as Error, showSnackbar: true })
            );

        } finally {
            dispatch(setIsGoogleAnalyticsInsightLoading(false));
        }
    };

export const getGoogleAnalyticsDailyRevenueAction = (): AppThunk =>
    async (dispatch, getState) => {
        const { insightsState: { reportingDates } } = getState();
        let startDate = reportingDates?.startDateUTC ?? '';
        let endDate = reportingDates?.endDateUTC ?? '';
        if (reportingDates?.period !== 'custom') {
            ({ startDate, endDate } = getUTCDateRangeByPeriod(reportingDates?.period ?? DEFAULT_REPORTING_PERIOD));
        }

        try {
            let { googleAnalyticsSettingsV2State: { googleAnalyticsSettingsV2 }, insightsState: { encodedAccessToken } } = getState();

            if (!googleAnalyticsSettingsV2?.propertyId) {
                await dispatch(getGoogleAnalyticsSettingsV2Action());
            }

            let { externalAuthorizationsState: { providers } } = getState();

            if (!encodedAccessToken || isEmpty(providers)) {
                await dispatch(getProvidersAction(ExternalConnectorTypes.GOOGLE_ANALYTICS));
            }

            ({ externalAuthorizationsState: { providers } } = getState());

            if (providers[ExternalConnectorTypes.GOOGLE_ANALYTICS]?.credentials?.scope && !providers[ExternalConnectorTypes.GOOGLE_ANALYTICS]?.credentials?.scope.split(' ').includes(GOOGLE_ANALYTICS_READONLY_SCOPE)) {
                return dispatch(setErrorNoteAction(GoogleAnalyticsInsightsErrorType.GA_INCORRECT_SCOPES));
            }

            // Check GA Provider Authorization Status
            if (providers[ExternalConnectorTypes.GOOGLE_ANALYTICS]?.status !== ExternalAuthStatus.AUTHORIZED && !isEmpty(providers)) {
                return dispatch(setErrorNoteAction(GoogleAnalyticsInsightsErrorType.GA_AUTHORIZATION_FAILED));
            }

            if (providers[ExternalConnectorTypes.GOOGLE_ANALYTICS]?.status === ExternalAuthStatus.AUTHORIZED
                && providers[ExternalConnectorTypes.GOOGLE_ANALYTICS]?.authId
            ) {
                await dispatch(refreshExpiredTokenAction(providers[ExternalConnectorTypes.GOOGLE_ANALYTICS]?.authId));
            }

            ({ googleAnalyticsSettingsV2State: { googleAnalyticsSettingsV2 }, insightsState: { encodedAccessToken } } = getState());

            if (!googleAnalyticsSettingsV2 && providers[ExternalConnectorTypes.GOOGLE_ANALYTICS]) {
                return dispatch(setErrorNoteAction(GoogleAnalyticsInsightsErrorType.GA_CONFIG_NOT_FOUND));
            }

            if (!googleAnalyticsSettingsV2?.propertyId && providers[ExternalConnectorTypes.GOOGLE_ANALYTICS]) {
                return dispatch(setErrorNoteAction(GoogleAnalyticsInsightsErrorType.GA_PROPERTY_ID_REQUIRED));
            }

            if (!googleAnalyticsSettingsV2?.audience && providers[ExternalConnectorTypes.GOOGLE_ANALYTICS]) {
                return dispatch(setErrorNoteAction(GoogleAnalyticsInsightsErrorType.GA_AUDIENCE_NOT_SET));
            }

            if (encodedAccessToken && googleAnalyticsSettingsV2?.propertyId) {
                await getGoogleAnalyticsAudience({ accessToken: encodedAccessToken, property: googleAnalyticsSettingsV2?.propertyId });
            }

            if (!encodedAccessToken) {
                // Show Marketing Page
            }

            dispatch(setErrorNoteAction(null));
            const googleAnalyticsAccessToken: string = encodedAccessToken ?? '';
            if (!googleAnalyticsSettingsV2?.propertyId
                || !googleAnalyticsAccessToken
                || googleAnalyticsAccessToken.trim() === '') {
                dispatch(toggleGooleAnalyticsInsightsMarketingPage(true));
                return;
            }
            const response = await getGoogleAnalyticsDailyRevenue(
                googleAnalyticsSettingsV2?.propertyId ?? '',
                {
                    startDate,
                    endDate,
                    accessToken: googleAnalyticsAccessToken,
                    audience: googleAnalyticsSettingsV2?.audience
                }
            );
            if (response.status === 200) {
                dispatch(setGoogleAnalyticsDailyRevenue(response.data.data));
            }

        } catch (err) {
            const error = err as AxiosError;
            const errorType = error?.response?.data?.type || '';
            return dispatch(
                errorType.includes('audience/incorrectMembershipDuration')
                    ? setErrorNoteAction(GoogleAnalyticsInsightsErrorType.GA_AUDIENCE_NOT_DETECTED)
                    : errorType.includes('audience/audienceNotFound')
                        ? setErrorNoteAction(GoogleAnalyticsInsightsErrorType.GA_AUDIENCE_NAME_INCORRECT)
                        : errorType.includes('refreshToken/expired')
                            ? setErrorNoteAction(GoogleAnalyticsInsightsErrorType.GA_AUTHORIZATION_FAILED)
                            : errorType.includes('googleAnalytics/insufficientPermission')
                                ? setErrorNoteAction(GoogleAnalyticsInsightsErrorType.GA_AUDIENCE_NAME_INCORRECT)
                                : errorType.includes('audience/incorrectIncludeScope')
                                    ? setErrorNoteAction(GoogleAnalyticsInsightsErrorType.GA_AUDIENCE_SCOPE_INCORRECT)
                                    : handleErrorAction({ error: err as Error, showSnackbar: true })
            );
        } finally {
            dispatch(setIsGoogleAnalyticsDailyRevenueLoading(false));
        }
    };

export const getInsightsHubByDayAction = (): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId, currencyCode } },
            insightsState: { insightsHubDates },
            campaignsState: { campaigns }
        } = getState();
        let startDate = insightsHubDates?.startDateUTC ?? '';
        let endDate = insightsHubDates?.endDateUTC ?? '';
        if (insightsHubDates?.period !== 'custom') {
            ({ startDate, endDate } = getUTCDateRangeByPeriod(insightsHubDates?.period ?? DEFAULT_REPORTING_PERIOD));
        }
        try {
            const response = await getInsightsHubByDay({
                siteId,
                startDate,
                endDate,
                currency: currencyCode ?? 'USD',
            });
            if (response.status === 200) {
                const rawData = response.data.data;

                const filteredData = {
                    ...rawData,
                    topPerformers: (rawData.topPerformers ?? [])
                        .filter((campaign: { campaignId: number }) =>
                            campaigns?.includes(campaign.campaignId))
                        .slice(0, 3),
                    needsAttention: (rawData.needsAttention ?? [])
                        .filter((campaign: { campaignId: number }) =>
                            campaigns?.includes(campaign.campaignId))
                        .slice(0, 3),
                };
                dispatch(setInsightsHubByDay(filteredData));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        } finally {
            dispatch(toggleIsInsightsHubByDayLoading(false));
        }
    };
