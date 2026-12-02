import { AppThunk } from '@/store';
import { AxiosError } from 'axios';
import { startPolling } from '@/utils/polling';
import { PollingKeys } from '@/enums/polling-keys';
import { AttentiveCustomerDataStatus } from '@/enums/attentive-customer-data-status';
import { handleErrorAction, handleSuccessAction } from '@/store/responseHandling/action';
import { externalAuthProviderImportCSV, externalAuthProviderImportCSVStatus } from '@/services/api/boost-admin';
import { setExternalAuthProviderCSVStatus, setUploadFormState, UploadFormAction, setIsExternalAuthProviderCSVStatusLoadingState } from '@/store/external-authorizations/slice';

export const setUploadFormAction = (formAction: UploadFormAction) =>
    (dispatch: any) => {
        dispatch(setUploadFormState(formAction));
    };

export const toggleExternalAuthProviderCSVStatusLoadingStateAction = (isLoading: boolean) =>
    (dispatch: any) => {
        dispatch(setIsExternalAuthProviderCSVStatusLoadingState(isLoading));
    };

export const externalAuthProviderImportCSVStatusAction = (authId: number): AppThunk =>
    async (dispatch: any) => {
        try {
            const response = await externalAuthProviderImportCSVStatus(authId);
            if (response.status === 200) {
                await dispatch(setExternalAuthProviderCSVStatus(response.data));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, throwError: true }));
        } finally {
            dispatch(toggleExternalAuthProviderCSVStatusLoadingStateAction(false));
        }
    };

export const externalAuthProviderImportCSVAction = (authId: number, csvFile: File): AppThunk =>
    async (dispatch, getState) => {
        const {
            translationState: { translations }
        } = getState();
        try {
            const response = await externalAuthProviderImportCSV(authId, csvFile);
            if (response.status === 202) {
                dispatch(handleSuccessAction({
                    messages: [translations.attentive!.attentiveCSVUploadSuccessfull]
                }));
                dispatch(pollExternalAuthProviderCSVStatusAction(authId));
            }
        } catch (err) {
            dispatch(handleErrorAction({
                error: err as Error,
                ...((err as AxiosError).code !== 'ERR_NETWORK' ? { showSnackbar: true } : {}),
                throwError: true
            }));
        }
    };

export const pollExternalAuthProviderCSVStatusAction = (authId: number): AppThunk =>
    async (dispatch, getState) => {
        const { translationState: { translations } } = getState();
        startPolling({
            key: PollingKeys.ATTENTIVE_CSV_IMPORT_STATUS,
            strategy: 'exponential',
            interval: 30000,
            startImmediately: true,
            onStop: (reason) => {
                if (reason === 'maxRetries') {
                    dispatch(
                        handleErrorAction({
                            error: new Error(
                                translations.attentive!.attentiveCSVStatusFetchFailed
                            ),
                            showSnackbar: true,
                        })
                    );
                }
            },

            pollingFn: async (pollCtrl) => {
                await dispatch(externalAuthProviderImportCSVStatusAction(authId));
                const { externalAuthorizationsState: { attentiveCSVStatus } } = getState();

                const isPaused = [
                    AttentiveCustomerDataStatus.UNINITIALIZED,
                    AttentiveCustomerDataStatus.PROCESSED,
                    AttentiveCustomerDataStatus.ERROR,
                ].includes(attentiveCSVStatus?.processingCustomerData);

                if (!isPaused) {
                    pollCtrl.setNextDelay(5000);
                }
            },
        });
    };
