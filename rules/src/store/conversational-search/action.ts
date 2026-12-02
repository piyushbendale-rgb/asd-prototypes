import { AppThunk } from '@/store';
import { emitEvent } from '@/hooks/useEventBus';
import { ConversationalSearch } from '@/models/ConversationalSearch';
import { handleErrorAction, handleSuccessAction } from '@/store/responseHandling/action';
import { create, getList, update, getSessionUsageLimit } from '@/services/api/conversational-search';
import { setConversationalSearchActiveTabIndexState, setFormState, FormAction, setIsLoadingState, setConversationalSearch, setSessionUsageLimit, setSessionUsageLimitIsLoadingState } from '@/store/conversational-search/slice';

export const toggleIsLoadingAction = (isLoading: boolean) =>
    (dispatch: any) => {
        dispatch(setIsLoadingState(isLoading));
    };

export const toggleSessionUsageLimitIsLoadingAction = (isLoading: boolean) =>
    (dispatch: any) => {
        dispatch(setSessionUsageLimitIsLoadingState(isLoading));
    };

export const setFormAction = (formAction: FormAction) =>
    (dispatch: any) => {
        dispatch(setFormState(formAction));
    };

export const setConversationalSearchActiveTabIndexAction = (
    activeIndex?: number
) =>
    (dispatch: any) => {
        const tabs = ['overview', 'configurations', 'attribute-mappings', 'custom-instructions', 'session-limit'];
        const tabFromUrl = new URLSearchParams(window.location.search).get('tab');
        const indexFromUrl = tabs.indexOf(tabFromUrl || '');
        const finalIndex = activeIndex ?? (indexFromUrl !== -1 ? indexFromUrl : 0);
        dispatch(setConversationalSearchActiveTabIndexState(finalIndex));
        emitEvent('URL_QUERY_SET', { key: 'tab', value: tabs[finalIndex] });
    };

export const getConversationalSearchAction = (): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } } } = getState();
        try {
            const response = await getList(siteId);
            if (response.status === 200) {
                dispatch(setConversationalSearch(response.data));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true, skipErrorCodes: [404] }));
        } finally {
            dispatch(toggleIsLoadingAction(false));
        }
    };

export const getSessionUsageLimitAction = (): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } } } = getState();
        try {
            const response = await getSessionUsageLimit(siteId);
            if (response.status === 200) {
                dispatch(setSessionUsageLimit(response.data));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true, skipErrorCodes: [404] }));
        } finally {
            dispatch(toggleSessionUsageLimitIsLoadingAction(false));
        }
    };

export const createConversationalSearchAction = (data: ConversationalSearch): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } }, translationState: { translations } } = getState();
        try {
            const response = await create(siteId, data);
            if (response.status === 200) {
                dispatch(setConversationalSearch(response.data));
                dispatch(handleSuccessAction({
                    messages: [translations.conversationalSearch!.createFormSnackbarSuccessLabel]
                }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, throwError: true }));
        }
    };

export const updateConversationalSearchAction = (data: ConversationalSearch): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } }, translationState: { translations } } = getState();
        try {
            const response = await update(siteId, data);
            if (response.status === 200) {
                dispatch(setConversationalSearch(response.data));
                dispatch(handleSuccessAction({
                    messages: [translations.conversationalSearch!.editFormSnackbarSuccessLabel]
                }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, throwError: true }));
        }
    };
