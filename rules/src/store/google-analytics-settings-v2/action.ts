import { AppThunk } from '@/store';
import { ExternalConnectorTypes } from '@/enums/external-connector-types';
import { GoogleAnalyticsSettingsV2 } from '@/models/GoogleAnalyticsSettingsV2';
import { handleErrorAction, handleSuccessAction } from '@/store/responseHandling/action';
import { getForSiteId, create, update } from '@/services/api/google-analytics-settings-v2';
import { GoogleAnalyticsInsightsErrorType } from '@/enums/google-analytics-insights-error-type';
import { getGoogleAnalyticsAccountSummaries, getGoogleAnalyticsAudience } from '@/services/api/insights';
import { setErrorNoteAction, toggleIsLoadingAction as toggleIsLoadingActionInsights } from '@/store/insights/action';
import { setGoogleAnalyticsSettingsV2, setIsLoadingState, setFormState, FormAction, setAccountSummaries, setAudience, setOpenSetProfileDialog, setCurrentSiteIdForConfiguration, setConfigurationsBySite, setSingleConfigurationIsLoadingState, setGAManageRecordFormState } from '@/store/google-analytics-settings-v2/slice';

const GOOGLE_ANALYTICS_READONLY_SCOPE = 'https://www.googleapis.com/auth/analytics.readonly';

export const setFormAction = (formAction: FormAction) =>
    (dispatch: any) => {
        dispatch(setFormState(formAction));
    };
    
export const setGAManageRecordFormAction = (gaFormAction: FormAction) =>
    (dispatch: any) => {
        dispatch(setGAManageRecordFormState(gaFormAction));
    };

export const toggleIsLoadingAction = (isLoading: boolean) =>
    (dispatch: any) => {
        dispatch(setIsLoadingState(isLoading));
    };

export const toggleSingleConfigurationIsLoadingStateAction = (isLoading: boolean) =>
    (dispatch: any) => {
        dispatch(setSingleConfigurationIsLoadingState(isLoading));
    };

export const setOpenSetProfileDialogAction = (openSetProfileDialog: boolean) =>
    (dispatch: any) => {
        dispatch(setOpenSetProfileDialog(openSetProfileDialog));
    };

export const setCurrentSiteIdForConfigurationAction = (currentSiteId: string) =>
    (dispatch: any) => {
        dispatch(setCurrentSiteIdForConfiguration(currentSiteId));
    };

export const setConfigurationsBySiteAction = (googleAnalyticsSettingsV2: GoogleAnalyticsSettingsV2) =>
    (dispatch: any) => {
        dispatch(setConfigurationsBySite(googleAnalyticsSettingsV2));
    };

export const getSingleSiteConfigurationAction = (siteId: string): AppThunk =>
    async (dispatch) => {
        try {
            const response = await getForSiteId(siteId);

            if (response.status === 200) {
                dispatch(setConfigurationsBySiteAction(response.data));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, skipErrorCodes: [404] }));
        } finally {
            dispatch(toggleSingleConfigurationIsLoadingStateAction(false));
        }
    };

export const getGoogleAnalyticsSettingsV2Action = (): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } } } = getState();
        try {
            const response = await getForSiteId(siteId);
            if (response.status === 200) {
                dispatch(setGoogleAnalyticsSettingsV2(response.data));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true, skipErrorCodes: [404] }));
        } finally {
            dispatch(toggleIsLoadingAction(false));
        }
    };

export const createGoogleAnalyticsSettingsV2Action = (googleAnalyticsSettingsV2: GoogleAnalyticsSettingsV2, passedSiteId?: string): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } }, translationState: { translations } } = getState();
        try {
            const response = await create(passedSiteId ?? siteId, googleAnalyticsSettingsV2);
            if (response.status === 200) {
                dispatch(setGoogleAnalyticsSettingsV2(response.data));
                dispatch(handleSuccessAction({
                    messages: [translations.googleAnalyticsConfigurations!.editFormSnackbarSuccessLabel]
                }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
    };

export const updateGoogleAnalyticsSettingsV2Action = (googleAnalyticsSettingsV2: GoogleAnalyticsSettingsV2, passedSiteId?: string): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } }, translationState: { translations } } = getState();
        try {
            const response = await update(passedSiteId ?? siteId, googleAnalyticsSettingsV2);
            if (response.status === 200) {
                dispatch(setGoogleAnalyticsSettingsV2(response.data));
                dispatch(handleSuccessAction({
                    messages: [translations.googleAnalyticsConfigurations!.editFormSnackbarSuccessLabel]
                }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
    };

export const getGoogleAnalyticsAccountSummariesAction = (accessToken: string): AppThunk =>
    async (dispatch, getState) => {
        const { externalAuthorizationsState: { providers } } = getState();
        try {
            if (providers[ExternalConnectorTypes.GOOGLE_ANALYTICS]?.credentials?.scope && !providers[ExternalConnectorTypes.GOOGLE_ANALYTICS]?.credentials?.scope.split(' ').includes(GOOGLE_ANALYTICS_READONLY_SCOPE)) {
                return dispatch(setErrorNoteAction(GoogleAnalyticsInsightsErrorType.GA_INCORRECT_SCOPES));
            }

            const response = await getGoogleAnalyticsAccountSummaries({ accessToken });
            if (response.status === 200) {
                dispatch(setAccountSummaries(response.data?.data?.AccountSummaries ?? []));
                dispatch(setOpenSetProfileDialogAction(true));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        } finally {
            dispatch(toggleIsLoadingActionInsights(false));
            dispatch(toggleSingleConfigurationIsLoadingStateAction(false));
        }
    };

export const getGoogleAnalyticsAudienceAction = (accessToken: string, property: string, accountID: string, websiteIds?: Array<string>, showSnackbar?: boolean): AppThunk =>
    async (dispatch, getState) => {
        const { googleAnalyticsSettingsV2State: { accountSummaries }, externalAuthorizationsState: { providers } } = getState();
        try {
            if (providers[ExternalConnectorTypes.GOOGLE_ANALYTICS]?.credentials?.scope && !providers[ExternalConnectorTypes.GOOGLE_ANALYTICS]?.credentials?.scope.split(' ').includes(GOOGLE_ANALYTICS_READONLY_SCOPE)) {
                return dispatch(setErrorNoteAction(GoogleAnalyticsInsightsErrorType.GA_INCORRECT_SCOPES));
            }

            const response = await getGoogleAnalyticsAudience({ accessToken, property });
            if (response.status === 200) {
                dispatch(setAudience(response.data?.data?.Name ?? ''));
                if (accountSummaries) {
                    const updatedConfiguration: GoogleAnalyticsSettingsV2 = {
                        accountId: accountID,
                        propertyId: property,
                        audience: response.data?.data?.Name ?? '',
                        siteSearchEvent: '',
                        enabled: true,
                        usePagePathPlusQueryString: false
                    };

                    if (websiteIds && websiteIds.length > 0) {
                        await dispatch(batchCreateGoogleAnalyticsAction(updatedConfiguration, websiteIds));
                    }
                }
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: showSnackbar ?? true, throwError: true }));
        }
    };

export const batchCreateGoogleAnalyticsAction = (settings: GoogleAnalyticsSettingsV2, siteIds: string[]): AppThunk =>
    async (dispatch: any, getState: any) => {
        const { translationState: { translations } } = getState();
        try {
            const requests = siteIds.map(async (siteId) => {
                // We first do update in case it is not created or fresh configuration we create one
                try {
                    return await update(siteId, settings);
                } catch (err: any) {
                    if (err?.response?.status === 404 || err?.status === 404) {
                        return await create(siteId, settings);
                    }
                    throw err;
                }
            });

            try {
                await Promise.all(requests);
                dispatch(handleSuccessAction({
                    messages: [translations.googleAnalyticsConfigurations!.propertyIdSuccessLabel]
                }));
            } catch (err) {
                throw err;
            }

        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true, throwError: true }));
        }
    };
