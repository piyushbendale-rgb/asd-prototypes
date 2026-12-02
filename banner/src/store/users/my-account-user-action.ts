import { AppThunk } from '@/store';
import { emitEvent } from '@/hooks/useEventBus';
import { UserType, toggleIsLoadingAction } from '@/store/users/action';
import { updateMyAccountUser, getMyAccountUser } from '@/services/api/users';
import { setMyAccountUser, setMyAccountActiveTabIndexState } from '@/store/users/slice';
import { handleErrorAction, handleSuccessAction } from '@/store/responseHandling/action';

//TODO: Need to remove APp thunk from here.
export const setMyAccountActiveTabIndexAction = (activeIndex?: number): AppThunk =>
    (dispatch, getState) => {
        const tabs = ['user-profile', 'notification-settings', 'multi-factor-authentication'];
        const tabFromUrl = new URLSearchParams(window.location.search).get('tab');
        const indexFromUrl = tabs.indexOf(tabFromUrl || '');
        const finalIndex = activeIndex ?? (indexFromUrl !== -1 ? indexFromUrl : 0);
        const { usersState: { myAccountActiveTabIndex } } = getState();
        if (myAccountActiveTabIndex === finalIndex) return;
        dispatch(setMyAccountActiveTabIndexState(finalIndex));
        if (tabs[finalIndex] !== tabFromUrl) {
            emitEvent('URL_QUERY_SET', { key: 'tab', value: tabs[finalIndex] });
        }
    };

export const getMyAccountUserAction = (): AppThunk =>
    async (dispatch) => {
        try {
            const response = await getMyAccountUser();
            if (response.status === 200) {
                dispatch(setMyAccountUser(response.data));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        } finally {
            dispatch(toggleIsLoadingAction(false));
        }
    };

export const updateMyAccountUserAction = (user: UserType): AppThunk =>
    async (dispatch, getState) => {
        const { translationState: { translations } } = getState();
        try {
            const response = await updateMyAccountUser(user);
            if (response.status === 200) {
                dispatch(setMyAccountUser({ ...user, ...response.data }));
                dispatch(handleSuccessAction({
                    messages: [translations.myAccount!.editFormSnackbarSuccessLabel]
                }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, throwError: true }));
        }
    };
