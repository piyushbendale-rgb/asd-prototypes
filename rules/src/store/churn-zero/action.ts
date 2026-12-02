import { AppThunk, RootState } from '@/store';
import { UserRole } from '@/enums/user-roles';
import { SecretKey } from '@/enums/SecretKey';
import { setChurnZeroInitialized } from '@/store/churn-zero/slice';
import { handleErrorAction } from '@/store/responseHandling/action';
import { initChurnZero, resetChurnZero, trackChurnZeroEvent } from '@/utils/churnzero';

export const setChurnZeroInitializedAction = (isChurnZeroInitialized: boolean | null) =>
    (dispatch: any) => {
        dispatch(setChurnZeroInitialized(isChurnZeroInitialized));
    };

export const initializeChurnZeroAction = (action: 'SIGN_IN' | 'GOOGLE_SIGN_IN' | 'MFA_SIGN_IN' | 'PAGE_REFRESH') =>
    (dispatch: any, getState: () => RootState) => {
        const { churnZeroState: { isChurnZeroInitialized } } = getState();

        try {
            if (!isChurnZeroInitialized) {
                const {
                    usersState: { currentUser, orgLevelRoles },
                    secretsState: { values }
                } = getState();

                // ChurnZero should only track non-internal users; skip init entirely for
                // superuser/developer org roles so every ChurnZero event (page views, API
                // audit, login) no-ops via the isChurnZeroReady() guard.
                const isInternalUser = [UserRole.ROLE_SUPERUSER, UserRole.ROLE_DEVELOPER].some((role) => orgLevelRoles?.includes(role));
                if (isInternalUser) {
                    return;
                }

                if (!currentUser?.email) {
                    return;
                }

                const chargebeeCompanyId = values[SecretKey.SERVICE_PLANS_CHARGEBEE_COMPANY_ID];
                if (!chargebeeCompanyId) {
                    return;
                }

                initChurnZero(chargebeeCompanyId, currentUser.email);
                dispatch(setChurnZeroInitialized(true));
                if (action === 'SIGN_IN') dispatch(trackChurnZeroEventAction('Login Successful'));
                else if (action === 'GOOGLE_SIGN_IN') dispatch(trackChurnZeroEventAction('Google Login Successful'));
                else if (action === 'MFA_SIGN_IN') dispatch(trackChurnZeroEventAction('MFA Login Successful'));
                else dispatch(trackChurnZeroEventAction('Page Refresh'));
            }
        } catch (err) {
            dispatch(setChurnZeroInitialized(false));
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
    };

export const trackChurnZeroEventAction = (
    event: string
) =>
    (dispatch: any, getState: () => RootState) => {
        try {
            const { churnZeroState: { isChurnZeroInitialized } } = getState();
            if (isChurnZeroInitialized) {
                trackChurnZeroEvent(event);
            }
        }
        catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
    };

export const resetChurnZeroEventAction = (): AppThunk =>
    async (dispatch: any, getState: () => RootState) => {
        try {
            const { churnZeroState: { isChurnZeroInitialized } } = getState();
            if (isChurnZeroInitialized) {
                await resetChurnZero();
            }
        }
        catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
    };
