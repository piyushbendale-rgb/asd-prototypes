import { AppThunk } from '@/store';
import { AxiosError } from 'axios';
import { emitEvent } from '@/hooks/useEventBus';
import { setFaroBaseContext } from '@/utils/faro';
import { getCookie, removeCookie } from '@/utils/cookie';
import { AuthMFADetails } from '@/models/AuthMfaDetails';
import { setNewRelicBaseContext } from '@/utils/newrelic';
import { VerifyMfaOtpErrorResponse } from '@/dto/auth-mfa-details';
import { handleErrorAction, handleSuccessAction } from '@/store/responseHandling/action';
import { resetUserflowEventAction, setUserflowInitializedAction, trackUserflowEventAction } from '@/store/user-flow/action';
import { resetChurnZeroEventAction, setChurnZeroInitializedAction, trackChurnZeroEventAction } from '@/store/churn-zero/action';
import { setAuthState, setEncodeTokenState, setIsSessionRefreshLoadingState, setIsSignoutLoadingState, setAuthMFADetailsState } from '@/store/auth/slice';
import { changePassword, resetPassword, signIn, signOut, signupConfirm, signupRequest, refreshSession, verifyMfaOtp, verifyMfaResendOtp } from '@/services/api/auth';

export const toggleIsSessionRefreshLoadingAction = (isLoading: boolean) =>
    (dispatch: any) => {
        dispatch(setIsSessionRefreshLoadingState(isLoading));
    };

export const toggleIsSignoutLoadingAction = (isLoading: boolean) =>
    (dispatch: any) => {
        dispatch(setIsSignoutLoadingState(isLoading));
    };

export const getAuthUserAction = () =>
    (dispatch: any, getState: any) => {
        const encodedToken = getCookie('front-token');
        if (encodedToken) {
            dispatch(setEncodeTokenState(encodedToken));
            const { authState: { authUser } } = getState();
            dispatch(setAuthState({ isAuthSuccessful: true, loggedInUser: authUser?.sub }));
        }
    };

export const signInAction = (email: string, password: string): AppThunk =>
    async (dispatch) => {
        try {
            const response = await signIn(email, password);
            if (response.status === 200) {
                if ((response.data as AuthMFADetails).mfaRequired) {
                    dispatch(setAuthMFADetailsState({
                        ...response.data as AuthMFADetails,
                        email: email ?? null
                    }));
                    return;
                } else {
                    dispatch(setEncodeTokenState(response.headers['front-token']));
                    dispatch(setAuthState({ isAuthSuccessful: true, loggedInUser: response.data.userId ?? '' }));
                    return response.data.userId;
                }
            }
        } catch (err) {
            return dispatch(handleErrorAction({ error: err as Error, throwError: true }));
        }
    };

export const signOutAction = (): AppThunk =>
    async (dispatch) => {
        try {
            dispatch(toggleIsSignoutLoadingAction(true));
            await signOut();
            dispatch(trackUserflowEventAction('logout_successful', null, true));
            dispatch(trackChurnZeroEventAction('Logout Successful'));
            dispatch(setAuthState({ isAuthSuccessful: null, loggedInUser: null }));
            removeCookie('front-token');
            removeCookie('_rk');
            setFaroBaseContext(null);
            setNewRelicBaseContext(null);
            await dispatch(resetUserflowEventAction());
            dispatch(setUserflowInitializedAction(null));
            await dispatch(resetChurnZeroEventAction());
            dispatch(setChurnZeroInitializedAction(null));
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, throwError: true }));
        } finally {
            dispatch(toggleIsSignoutLoadingAction(false));
        }
    };

export const refreshSessionAction = (): AppThunk =>
    async (dispatch, getState) => {
        try {
            dispatch(toggleIsSessionRefreshLoadingAction(true));
            const { usersState: { currentUser } } = getState();
            const response = await refreshSession();
            dispatch(setEncodeTokenState(response.headers['front-token']));
            dispatch(setAuthState({ isAuthSuccessful: true, loggedInUser: currentUser?.id?.toString() ?? null }));
            emitEvent('AUTH_SESSION_REFRESH_SUCCESS_EVENT');
        } catch (err) {
            dispatch(setAuthState({ isAuthSuccessful: null, loggedInUser: null }));
            dispatch(handleErrorAction({ error: err as Error, throwError: true }));
            emitEvent('AUTH_SESSION_REFRESH_FAILURE_EVENT');
        } finally {
            dispatch(toggleIsSessionRefreshLoadingAction(false));
        }
    };

export const changePasswordAction = (newPassword: string, token: string): AppThunk =>
    async (dispatch) => {
        try {
            await changePassword({ newPassword, token });
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, throwError: true }));
        }
    };

export const resetPasswordAction = (email: string): AppThunk =>
    async (dispatch) => {
        try {
            await resetPassword({ email });
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, throwError: true }));
        }
    };

export const signupRequestAction = (email: string, successMessage?: string): AppThunk =>
    async (dispatch) => {
        try {
            await signupRequest({ email });
            successMessage && dispatch(handleSuccessAction({
                messages: [successMessage]
            }));
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, throwError: true }));
        }
    };

export const signupConfirmAction = (password: string, token: string): AppThunk =>
    async (dispatch) => {
        try {
            await signupConfirm({ password, token });
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, throwError: true }));
        }
    };

export const verifyMfaOtpAction = (otp: string): AppThunk =>
    async (dispatch, getState) => {
        try {
            const { authState: { authMFADetails } } = getState();
            if (!authMFADetails) return;
            const response = await verifyMfaOtp({
                sessionCode: authMFADetails.sessionCode,
                execution: authMFADetails.execution,
                tabId: authMFADetails.tabId,
                clientId: authMFADetails.clientId,
                kcState: authMFADetails.kcState,
                otp
            });
            if (response.status === 200) {
                dispatch(setEncodeTokenState(response.headers['front-token']));
                dispatch(setAuthState({ isAuthSuccessful: true, loggedInUser: response.data.userId }));
                return response.data.userId;
            }
        } catch (err) {
            const error = err as AxiosError<VerifyMfaOtpErrorResponse>;
            if (error.response?.status === 401) {
                const { authState: { authMFADetails } } = getState();
                if (!authMFADetails || !error.response.data?.mfaState) return;
                dispatch(
                    setAuthMFADetailsState({
                        ...authMFADetails,
                        sessionCode: error.response.data.mfaState.sessionCode,
                    })
                );
            }
            return dispatch(handleErrorAction({ error: err as Error, throwError: true }));
        }
    };

export const verifyMfaResendOtpAction = (): AppThunk =>
    async (dispatch, getState) => {
        try {
            const { authState: { authMFADetails } } = getState();
            if (!authMFADetails) return;
            const response = await verifyMfaResendOtp({
                sessionCode: authMFADetails.sessionCode,
                execution: authMFADetails.execution,
                tabId: authMFADetails.tabId,
                clientId: authMFADetails.clientId,
                kcState: authMFADetails.kcState
            });
            if (response.status === 200) {
                dispatch(
                    setAuthMFADetailsState({
                        ...authMFADetails,
                        ...response.data
                    })
                );
            }
        } catch (err) {
            return dispatch(handleErrorAction({ error: err as Error, throwError: true }));
        }
    };
