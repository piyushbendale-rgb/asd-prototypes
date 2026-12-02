import dayjs from 'dayjs';
import { AppDispatch, AppThunk, RootState } from '@/store';
import { getCampaignsAction } from '@/store/campaigns/action';
import { getExperimentsAction } from '@/store/experiments/action';
import { handleErrorAction } from '@/store/responseHandling/action';
import { getTSAuthToken, getDefaultCategory } from '@/services/api/insights';
import { setAuthTokenState, setLegacyAuthTokenState, setReportingViewAction, ReportingViewAction, setIsLegacyReportState, setDefaultCategory } from '@/store/reporting-config/slice';

export const setIsLegacyReportStateAction = (isLegacyReport: boolean) =>
    (dispatch: AppDispatch) => {
        dispatch(setIsLegacyReportState(isLegacyReport));
    };

export const setReportingViewStateAction = (reportingAction: ReportingViewAction) =>
    (dispatch: AppDispatch) => {
        dispatch(setReportingViewAction(reportingAction));
    };

export const getAuthTokenAction = (state: RootState) => {
    const { authToken, legacyAuthToken, isLegacyReport } = state.reportingConfigState;
    return isLegacyReport ? legacyAuthToken : authToken;
};

export const initTsConfigAction = (): AppThunk =>
    async (dispatch, getState) => {
        try {
            const {
                reportingConfigState: { tsActiveConnectionFailureCount, isLegacyReport },
                websitesState: { selectedWebsite: { siteId, migrationCode } }
            } = getState();

            if (tsActiveConnectionFailureCount > 2) {
                isLegacyReport
                    ? dispatch(setLegacyAuthTokenState({ token: null }))
                    : dispatch(setAuthTokenState({ token: null }));

                dispatch(setReportingViewAction({ type: 'SET_AUTH_EXPIRY_BANNER' }));
            } else {
                const trackingCode = (isLegacyReport ? migrationCode : siteId) || siteId;

                let attempt = 0;
                let success = false;

                while (attempt < 3 && !success) {
                    try {
                        const response = await getTSAuthToken(siteId, trackingCode);
                        if (response.status === 200 && response.data.token) {
                            isLegacyReport
                                ? dispatch(setLegacyAuthTokenState({ token: response.data.token }))
                                : dispatch(setAuthTokenState({ token: response.data.token }));
                            success = true;
                        } else {
                            attempt++;
                        }
                    } catch (error) {
                        attempt++;
                        if (attempt === 3) throw error;
                    }
                }

                if (!success) throw new Error('ThoughtSpot token missing in Insights API response');
            }
        } catch (err) {
            dispatch(setReportingViewAction({ type: 'SET_AUTH_EXPIRY_BANNER' }));
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true, snackbarAction: 'refresh' }));
        }
    };


export const getExperimentsAndCampaignsAction = (): AppThunk =>
    async (dispatch) => {
        try {
            await Promise.all([dispatch(getExperimentsAction()), dispatch(getCampaignsAction())]);
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
    };

export const getDefaultCategoryAction = (): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } } } = getState();
        try {
            const response = await getDefaultCategory({
                siteId,
                startDate: dayjs().subtract(7, 'day').format('YYYY-MM-DD'),
                endDate: dayjs().format('YYYY-MM-DD')
            });

            dispatch(setDefaultCategory(response.data?.defaultCategoryName || null));
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: false }));
        }
    };

