import { AppThunk } from '@/store';
import { Synonyms } from '@/models/Synonyms';
import { parseCSV } from '@/utils/fileUpload';
import { emitEvent } from '@/hooks/useEventBus';
import { SynonymsType } from '@/enums/synonyms-type';
import { AxiosError } from '@/services/api/http/types';
import { FileExportType } from '@/enums/file-export-type';
import { delayWithSignal, resolveBatchDelayMs } from '@/utils/generic';
import { handleErrorAction, handleSuccessAction } from '@/store/responseHandling/action';
import { exportToCSV, exportToSpreadSheet, generateFilename } from '@/utils/fileDownload';
import { create, createMany, getForId, getList, remove, update } from '@/services/api/synonyms';
import { FormAction, setCurrentSynonym, setCursorPaginationState, setFormState, setGroupedSearchData, setGroupedSynonymsTableState, setIsLoadingState, setSynonyms, setSynonymsActiveTabIndexState, setOneWaySearchData, setOneWaySynonymsTableState, setUploadFormState, UploadFormAction, setAnalyticsLinkQuery } from '@/store/synonyms/slice';

export const setCurrentSynonymsAction = (synonyms: Synonyms | null) =>
    (dispatch: any) => {
        dispatch(setCurrentSynonym(synonyms));
        emitEvent('URL_QUERY_SET', { key: 'editid', value: synonyms?.id });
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

export const setSynonymsActiveTabIndexAction = (
    activeIndex?: number
) =>
    (dispatch: any) => {
        const tabs = ['grouped', 'one-way'];
        const tabFromUrl = new URLSearchParams(window.location.search).get('tab');
        const indexFromUrl = tabs.indexOf(tabFromUrl || '');
        const finalIndex = activeIndex ?? (indexFromUrl !== -1 ? indexFromUrl : 0);
        dispatch(setSynonymsActiveTabIndexState(finalIndex));
        emitEvent('URL_QUERY_SET', { key: 'tab', value: tabs[finalIndex] });
    };

export const setUploadFormAction = (formAction: UploadFormAction) =>
    (dispatch: any) => {
        dispatch(setUploadFormState(formAction));
    };

export const setOneWaySearchDataAction = (oneWaySearchData: Synonyms[]) =>
    (dispatch: any) => {
        dispatch(setOneWaySearchData(oneWaySearchData));
    };

export const setGroupedSearchDataAction = (oneWaySearchData: Synonyms[]) =>
    (dispatch: any) => {
        dispatch(setGroupedSearchData(oneWaySearchData));
    };

export const setGroupedSynonymsTableStateAction = (
    activeId: number | string | null,
    pagination: { pageIndex: number; pageSize: number } | null,
    sorting: Array<{ desc: boolean, id: string }> | null): AppThunk =>
    async (dispatch: any) =>
        await dispatch(setGroupedSynonymsTableState({ activeId, pagination, sorting }));

export const setOneWaySynonymsTableStateAction = (
    activeId: number | string | null,
    pagination: { pageIndex: number; pageSize: number } | null,
    sorting: Array<{ desc: boolean, id: string }> | null): AppThunk =>
    async (dispatch: any) =>
        await dispatch(setOneWaySynonymsTableState({ activeId, pagination, sorting }));

export const getSynonymsAction = (): AppThunk =>
    async (dispatch, getState) => {
        const {
            websitesState: { selectedWebsite: { siteId } },
            synonymsState: { cursorPaginationState: { pageSize, nextPageToken } }
        } = getState();
        try {
            const response = await getList(siteId, {
                pageSize,
                pageToken: nextPageToken
            });
            if (response.status === 200) {
                dispatch(setSynonyms(response.data.synonyms));
                dispatch(setCursorPaginationState({ nextPageToken: response.data.nextPageToken ?? null }));
                if (!response.data.synonyms.some(synonym => synonym.type === SynonymsType.ONEWAY)) dispatch(setOneWaySearchDataAction([]));
                if (!response.data.synonyms.some(synonym => synonym.type !== SynonymsType.ONEWAY)) dispatch(setGroupedSearchDataAction([]));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        } finally {
            dispatch(toggleIsLoadingAction(false));
        }
    };

export const getSynonymsForIdAction = (synonymsId: number): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } } } = getState();
        try {
            const response = await getForId(siteId, synonymsId);
            if (response.status === 200) {
                dispatch(setCurrentSynonym(response.data));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
    };

export const createSynonymsAction = (newSynonyms: Synonyms): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } }, synonymsState: { groupedSynonyms, oneWaySynonyms }, translationState: { translations } } = getState();
        try {
            const response = await create(siteId, newSynonyms);
            if (response.status === 200) {
                dispatch(setSynonyms([...groupedSynonyms, ...oneWaySynonyms, response.data]));
                dispatch(setSynonymsActiveTabIndexAction(response.data.type === SynonymsType.GROUPED ? 0 : 1));
                response.data.type === SynonymsType.GROUPED
                    ? await dispatch(setGroupedSynonymsTableStateAction(response.data.id ?? null, null, null))
                    : await dispatch(setOneWaySynonymsTableStateAction(response.data.id ?? null, null, null));
                dispatch(handleSuccessAction({
                    messages: [translations.synonyms!.createFormSnackbarSuccessLabel]
                }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, throwError: true }));
        }
    };

export const updateSynonymsAction = (synonymsId: number, newSynonyms: Synonyms): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } }, synonymsState: { groupedSynonyms, oneWaySynonyms }, translationState: { translations } } = getState();
        try {
            const response = await update(siteId, synonymsId, newSynonyms);
            if (response.status === 200) {
                dispatch(setSynonyms([...groupedSynonyms, ...oneWaySynonyms]
                    .map(synonym => synonym.id === synonymsId ? response.data : synonym)
                    .sort((a, b) => (a.id ?? 0) - (b.id ?? 0))));

                dispatch(setSynonymsActiveTabIndexAction(response.data.type === SynonymsType.GROUPED ? 0 : 1));
                response.data.type === SynonymsType.GROUPED
                    ? await dispatch(setGroupedSynonymsTableStateAction(synonymsId, null, null))
                    : await dispatch(setOneWaySynonymsTableStateAction(synonymsId, null, null));
                dispatch(handleSuccessAction({
                    messages: [translations.synonyms!.editFormSnackbarSuccessLabel]
                }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, throwError: true }));
        }
    };

export const removeSynonymsAction = (synonymsId: number, type: string): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } }, synonymsState: { groupedSynonyms, oneWaySynonyms }, translationState: { translations } } = getState();
        try {
            const response = await remove(siteId, synonymsId);
            if (response.status === 200) {
                dispatch(setSynonyms([...groupedSynonyms, ...oneWaySynonyms]
                    .filter(synonym => synonym.id !== synonymsId)));
                type === SynonymsType.GROUPED
                    ? await dispatch(setGroupedSynonymsTableStateAction(-1, null, null))
                    : await dispatch(setOneWaySynonymsTableStateAction(-1, null, null));
                dispatch(handleSuccessAction({
                    severity: 'info',
                    messages: [translations.synonyms!.deleteDialogSnackbarSuccessLabel]
                }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
    };

export const createManySynonymsAction = (csvFile: File, synonymsType: SynonymsType): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } }, translationState: { translations } } = getState();
        try {
            const newManySnonyms = await dispatch(parseAndFormatSynonymsAction(csvFile, synonymsType));
            const response = await createMany(siteId, newManySnonyms);
            if (response.status === 200) {
                await delayWithSignal(resolveBatchDelayMs());
                await dispatch(getSynonymsAction());
                dispatch(handleSuccessAction({
                    messages: [translations.synonyms!.createFormSnackbarSuccessLabel]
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

export const parseAndFormatSynonymsAction = (csvFile: File, synonymsType: SynonymsType): AppThunk<Promise<Synonyms[]>> =>
    async (_dispatch) => {
        try {
            const parsedData = await parseCSV(csvFile) as {
                terms: string;
                enabled: boolean;
                type: SynonymsType;
                alternateTerms?: string;
            }[];

            const synonymsArray = parsedData.map(item => {
                const terms: string[] = item.terms.split(',').map(term => term);
                const alternateTerms: string[] = item.alternateTerms ? item.alternateTerms.split(',').map(term => term.trim()) : [];

                const enabled: boolean = Number(item.enabled) === 1;

                const synonyms = synonymsType === SynonymsType.ONEWAY ?
                    new Synonyms(terms, synonymsType, enabled, alternateTerms) :
                    new Synonyms(terms, synonymsType, enabled);

                return synonyms;
            });
            return synonymsArray;
        } catch (error) {
            throw error; //Caller action will process the error
        }
    };

export const downloadFileAction = (
    filename: string,
    fileType: FileExportType,
    synonymType: string,
    sampleData?: Synonyms[]
): AppThunk =>
    async (dispatch, getState) => {
        const { synonymsState } = getState();
        const siteId = getState().websitesState.selectedWebsite.siteId;

        const synonymsData = synonymType === SynonymsType.GROUPED ? synonymsState.groupedSearchData : synonymsState.oneWaySearchData;

        let filteredSynonyms = sampleData || synonymsData;

        filteredSynonyms = filteredSynonyms.map(({ ...rest }: Synonyms) => {
            if (rest.alternateTerms && rest.alternateTerms.length === 0) {
                delete rest.alternateTerms;
            }

            // Normalize enabled to 1 or 0 based on its boolean value
            const updatedSynonym: Omit<Synonyms, 'type'> & { enabled: number } = {
                ...rest,
                enabled: rest.enabled ? 1 : 0,
            } as Omit<Synonyms, 'type'> & { enabled: number };
            return updatedSynonym;
        });

        const fileName = generateFilename(filename, siteId);
        try {
            if (fileType === FileExportType.CSV) {
                await exportToCSV(filteredSynonyms, fileName);
            } else if (fileType === FileExportType.SPREADSHEET) {
                await exportToSpreadSheet(filteredSynonyms, fileName);
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
    };
