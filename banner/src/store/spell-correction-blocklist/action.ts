import { AppThunk } from '@/store';
import { emitEvent } from '@/hooks/useEventBus';
import { SpellCorrectionBlocklist } from '@/models/SpellCorrectionBlocklist';
import { handleErrorAction, handleSuccessAction } from '@/store/responseHandling/action';
import { getList, getForId, create, update, remove } from '@/services/api/spell-correction-blocklist';
import { setCurrentSpellCorrectionBlocklist, setIsLoadingState, setFormState, FormAction, setSpellCorrectionBlocklist, setTableState, setCursorPaginationState } from '@/store/spell-correction-blocklist/slice';

export const setCurrentSpellCorrectionBlocklistAction = (spellCorrectionBlocklist: SpellCorrectionBlocklist) =>
    (dispatch: any) => {
        dispatch(setCurrentSpellCorrectionBlocklist(spellCorrectionBlocklist));
        emitEvent('URL_QUERY_SET', { key: 'editid', value: spellCorrectionBlocklist?.id });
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

export const getSpellCorrectionBlocklistAction = (): AppThunk =>
    async (dispatch, getState) => {
        const {
            websitesState: { selectedWebsite: { siteId } },
            spellCorrectionBlocklistState: { cursorPaginationState: { pageSize, nextPageToken } }
        } = getState();
        try {
            const response = await getList(siteId, {
                pageSize,
                pageToken: nextPageToken
            });
            if (response.status === 200) {
                dispatch(setSpellCorrectionBlocklist(response.data.blockedSpellCorrectTerms));
                dispatch(setCursorPaginationState({ nextPageToken: response.data.nextPageToken ?? null }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        } finally {
            dispatch(toggleIsLoadingAction(false));
        }
    };

export const getSpellCorrectionBlocklistIdAction = (spellcorrectionblocklistId: number): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } } } = getState();
        try {
            const response = await getForId(siteId, spellcorrectionblocklistId);
            if (response.status === 200) {
                dispatch(setCurrentSpellCorrectionBlocklist(response.data));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
    };

export const createSpellCorrectionBlocklistAction = (newSpellCorrectionBlocklist: SpellCorrectionBlocklist): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } }, spellCorrectionBlocklistState: { spellCorrectionBlocklist }, translationState: { translations } } = getState();
        try {
            const response = await create(siteId, newSpellCorrectionBlocklist);
            if (response.status === 200) {
                dispatch(setSpellCorrectionBlocklist([...spellCorrectionBlocklist, response.data]));
                dispatch(setTableStateAction(response.data.id ?? null, null, null));
                dispatch(handleSuccessAction({
                    messages: [translations.spellCorrectionBlocklist!.createFormSnackbarSuccessLabel]
                }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, throwError: true }));
        }
    };

export const updateSpellCorrectionBlocklistAction = (spellcorrectionblocklistId: number, newSpellCorrectionBlocklist: SpellCorrectionBlocklist): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } }, spellCorrectionBlocklistState: { spellCorrectionBlocklist }, translationState: { translations } } = getState();
        try {
            const response = await update(siteId, spellcorrectionblocklistId, newSpellCorrectionBlocklist);
            if (response.status === 200) {
                dispatch(setSpellCorrectionBlocklist(spellCorrectionBlocklist.map(blockedTerm => blockedTerm.id === spellcorrectionblocklistId ? response.data : blockedTerm)));
                dispatch(setTableStateAction(spellcorrectionblocklistId, null, null));
                dispatch(handleSuccessAction({
                    messages: [translations.spellCorrectionBlocklist!.editFormSnackbarSuccessLabel]
                }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, throwError: true }));
        }
    };

export const removeSpellCorrectionBlocklistAction = (spellcorrectionblocklistId: number): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } }, spellCorrectionBlocklistState: { spellCorrectionBlocklist }, translationState: { translations } } = getState();
        try {
            const response = await remove(siteId, spellcorrectionblocklistId);
            if (response.status === 200) {
                dispatch(setSpellCorrectionBlocklist(spellCorrectionBlocklist.filter(blockedTerm => blockedTerm.id !== spellcorrectionblocklistId)));
                dispatch(setTableStateAction(-1, null, null));
                dispatch(handleSuccessAction({
                    severity: 'info',
                    messages: [translations.spellCorrectionBlocklist!.blocklistDialogSnackbarSuccessLabel]
                }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
    };
