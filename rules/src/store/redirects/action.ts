import { AppThunk } from '@/store';
import { parseCSV } from '@/utils/fileUpload';
import { Redirects } from '@/models/Redirects';
import { emitEvent } from '@/hooks/useEventBus';
import { AxiosError } from '@/services/api/http/types';
import { FileExportType } from '@/enums/file-export-type';
import { delayWithSignal, resolveBatchDelayMs } from '@/utils/generic';
import { exportToCSV, generateFilename } from '@/utils/fileDownload';
import { handleErrorAction, handleSuccessAction } from '@/store/responseHandling/action';
import { create, createMany, getForId, getList, remove, update } from '@/services/api/redirects';
import { ExistingDialogAction, FormAction, setCurrentRedirect, setCursorPaginationState, setExistingRedirectsDialogState, setFormState, setIsLoadingState, setRedirect, setSearchData, setTableState, setUploadFormState, UploadFormAction, setAnalyticsLinkQuery } from '@/store/redirects/slice';

export const setCurrentRedirectsAction = (currentRedirect: Redirects) =>
    (dispatch: any) => {
        dispatch(setCurrentRedirect(currentRedirect));
        emitEvent('URL_QUERY_SET', { key: 'editid', value: currentRedirect?.id });
    };

export const setAnalyticsLinkQueryAction = (linkQuery: string | null) =>
    (dispatch: any) => dispatch(setAnalyticsLinkQuery(linkQuery));

export const toggleIsLoadingAction = (isLoading: boolean) =>
    (dispatch: any) => {
        dispatch(setIsLoadingState(isLoading));
    };

export const setFormAction = (formAction: FormAction) =>
    (dispatch: any) => {
        dispatch(setFormState(formAction));
    };

export const setExistingtDialogAction = (formAction: ExistingDialogAction) =>
    (dispatch: any) => {
        dispatch(setExistingRedirectsDialogState(formAction));
    };

export const setUploadFormAction = (formAction: UploadFormAction) =>
    (dispatch: any) => {
        dispatch(setUploadFormState(formAction));
    };

export const setSearchDataAction = (oneWaySearchData: Redirects[]) =>
    (dispatch: any) => {
        dispatch(setSearchData(oneWaySearchData));
    };

export const setTableStateAction = (
    activeId: number | string | null,
    pagination: { pageIndex: number; pageSize: number } | null,
    sorting: Array<{ desc: boolean, id: string }> | null): AppThunk =>
    async (dispatch: any) =>
        await dispatch(setTableState({ activeId, pagination, sorting }));

export const getRedirectsAction = (): AppThunk =>
    async (dispatch, getState) => {
        const siteId = getState().websitesState.selectedWebsite.siteId;
        const { cursorPaginationState: { pageSize, nextPageToken } } = getState().redirectsState;
        try {
            const response = await getList(siteId, {
                pageSize,
                pageToken: nextPageToken
            });
            if (response.status === 200) {
                dispatch(setRedirect(response.data.redirects));
                dispatch(setCursorPaginationState({ nextPageToken: response.data.nextPageToken ?? null }));
                if (response.data.redirects.length === 0) dispatch(setSearchDataAction([]));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        } finally {
            dispatch(toggleIsLoadingAction(false));
        }
    };

export const getRedirectsForIdAction = (redirectId: string): AppThunk =>
    async (dispatch, getState) => {
        const siteId = getState().websitesState.selectedWebsite.siteId;
        try {
            const response = await getForId(siteId, redirectId);
            if (response.status === 200) {
                dispatch(setCurrentRedirect(response.data));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
    };

export const createRedirectsAction = (newRedirects: Redirects): AppThunk =>
    async (dispatch, getState) => {
        const siteId = getState().websitesState.selectedWebsite.siteId;
        const translation = getState().translationState.translations;
        const { redirects } = getState().redirectsState;
        try {
            const response = await create(siteId, newRedirects);
            if (response.status === 200) {
                dispatch(setRedirect([...redirects, response.data]));
                dispatch(setTableStateAction(response.data.id ?? null, null, null));
                dispatch(handleSuccessAction({
                    messages: [translation.redirects!.createFormSnackbarSuccessLabel]
                }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, throwError: true }));
        }
    };

export const updateRedirectsAction = (redirectId: string, currentRedirect: Redirects): AppThunk =>
    async (dispatch, getState) => {
        const siteId = getState().websitesState.selectedWebsite.siteId;
        const translation = getState().translationState.translations;
        const { redirects } = getState().redirectsState;
        try {
            const response = await update(siteId, redirectId, currentRedirect);
            if (response.status === 200) {
                dispatch(setRedirect(redirects.map(redirect => redirect.id === decodeURIComponent(redirectId) ? response.data : redirect)));
                dispatch(setTableStateAction(response.data.id ?? null, null, null));
                dispatch(handleSuccessAction({
                    messages: [translation.redirects!.editFormSnackbarSuccessLabel]
                }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, throwError: true }));
        }
    };

export const removeRedirectsAction = (redirectId: string): AppThunk =>
    async (dispatch, getState) => {
        const siteId = getState().websitesState.selectedWebsite.siteId;
        const translation = getState().translationState.translations;
        const { redirects } = getState().redirectsState;
        try {
            const response = await remove(siteId, redirectId);
            if (response.status === 200) {
                dispatch(setRedirect(redirects.filter(redirect => redirect.id !== decodeURIComponent(redirectId))));
                dispatch(setTableStateAction(-1, null, null));
                dispatch(handleSuccessAction({
                    severity: 'info',
                    messages: [translation.redirects!.deleteDialogSnackbarSuccessLabel]
                }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
    };

export const createManyRedirectsAction = (csvFile: File): AppThunk =>
    async (dispatch, getState) => {
        const siteId = getState().websitesState.selectedWebsite.siteId;
        const translation = getState().translationState.translations;
        try {
            const newManyRedirects = await dispatch(parseAndFormatRedirectsAction(csvFile));
            const response = await createMany(siteId, newManyRedirects);
            if (response.status === 200) {
                await delayWithSignal(resolveBatchDelayMs(process.env.NEXT_PUBLIC_REDIRECT_BATCH_CREATE_DELAY_MS));
                await dispatch(getRedirectsAction());
                dispatch(handleSuccessAction({
                    messages: [translation.redirects!.createFormSnackbarSuccessLabel]
                }));
            }
        } catch (err) {
            dispatch(handleErrorAction({
                error: err as Error,
                ...((err as AxiosError).code !== 'ERR_NETWORK' ? { showSnackbar: true } : {}),
                throwError: true
            }));
        }
    };

export const parseAndFormatRedirectsAction = (csvFile: File): AppThunk<Promise<Redirects[]>> =>
    async (_dispatch) => {
        try {
            const parsedData: Array<
                {
                    terms: string[];
                    url?: string
                }
            > = await parseCSV(csvFile) as Array<
                {
                    terms: string[];
                    url?: string
                }
            >;

            const redirectsArray = parsedData.map((item) => {
                const terms: Array<string> = item.terms.toString().split(',').map(term => term.trim());
                const redirects = new Redirects(terms, item?.url ? item.url : '');
                return redirects;
            });

            return redirectsArray;
        } catch (error) {
            throw error; //Caller action will process the error
        }
    };

export const downloadFileAction = (
    filename: string,
    fileType: FileExportType,
    sampleData?: Redirects[]
): AppThunk =>
    async (dispatch, getState) => {
        const { redirectsState } = getState();
        const siteId = getState().websitesState.selectedWebsite.siteId;

        const redirectsData = sampleData || redirectsState.searchData;

        const filteredRedirects = redirectsData.map((redirect: Redirects) => {
            return {
                terms: redirect.terms.join(','),
                url: redirect.url
            };
        });
        const fileName = generateFilename(filename, siteId);
        try {
            if (fileType === FileExportType.CSV) {
                await exportToCSV(filteredRedirects, fileName);
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
    };
