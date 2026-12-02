import { AppThunk } from '@/store';
import { emitEvent } from '@/hooks/useEventBus';
import { InternalIps } from '@/models/InternalIps';
import { getList, create, remove, update } from '@/services/api/internal-ips';
import { handleErrorAction, handleSuccessAction } from '@/store/responseHandling/action';
import { setInternalIPs, setCurrentInternalIP, setIsLoadingState, FormAction, setFormState, setTableState, setCursorPaginationState } from '@/store/internal-ips/slice';

export const setCurrentInternalIPAction = (internalIp: InternalIps) =>
    (dispatch: any) => {
        dispatch(setCurrentInternalIP(internalIp));
        emitEvent('URL_QUERY_SET', { key: 'editid', value: internalIp?.id });
    };

export const toggleIsLoadingAction = (isLoading: boolean) =>
    (dispatch: any) => {
        dispatch(setIsLoadingState(isLoading));
    };

export const setTableStateAction = (
    activeId: number | string | null,
    pagination: { pageIndex: number; pageSize: number } | null,
    sorting: Array<{ desc: boolean, id: string }> | null): AppThunk =>
    async (dispatch: any) =>
        await dispatch(setTableState({ activeId, pagination, sorting }));

export const setFormAction = (formAction: FormAction) =>
    (dispatch: any) => {
        dispatch(setFormState(formAction));
    };

export const getInternalIPsAction = (): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } }, internalIPsState: { cursorPaginationState: { pageSize, nextPageToken } } } = getState();
        try {
            const response = await getList(siteId, {
                pageSize,
                pageToken: nextPageToken
            });
            if (response.status === 200) {
                dispatch(setInternalIPs(response.data.internalIps));
                dispatch(setCursorPaginationState({ nextPageToken: response.data.nextPageToken ?? null }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        } finally {
            dispatch(toggleIsLoadingAction(false));
        }
    };

export const createInternalIPsAction = (internalIp: InternalIps): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } }, translationState: { translations }, internalIPsState: { internalIPs } } = getState();
        try {
            const response = await create(siteId, internalIp);
            if (response.status === 200) {
                dispatch(setInternalIPs([...internalIPs, response.data]));
                dispatch(setTableStateAction(response.data.id ?? null, null, null));
                dispatch(
                    handleSuccessAction({
                        messages: [translations.internalIPs!.createFormSnackbarSuccessLabel],
                    })
                );
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, throwError: true }));
        }
    };

export const updateInternalIPsAction = (ipId: string, newInternalIp: InternalIps): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } }, translationState: { translations }, internalIPsState: { internalIPs } } = getState();
        try {
            const response = await update(siteId, ipId, newInternalIp);
            if (response.status === 200) {
                dispatch(setInternalIPs(internalIPs.map(internalIp => internalIp.id === ipId ? response.data : internalIp)));
                dispatch(setTableStateAction(ipId, null, null));
                dispatch(handleSuccessAction({
                    messages: [translations.internalIPs!.editFormSnackbarUpdateLabel]
                }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, throwError: true }));
        }
    };

export const removeInternalIPsAction = (ipId: string): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } }, internalIPsState: { internalIPs }, translationState: { translations } } = getState();
        try {
            const response = await remove(siteId, ipId);
            if (response.status === 200) {
                dispatch(setInternalIPs(internalIPs.filter(internalIp => internalIp.id !== ipId)));
                dispatch(setTableStateAction(-1, null, null));
                dispatch(handleSuccessAction({
                    severity: 'info',
                    messages: [translations.internalIPs!.deleteDialogSnackbarSuccessLabel]
                }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
    };
