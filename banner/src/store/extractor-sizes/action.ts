
import { AppThunk } from '@/store';
import { handleErrorAction } from '@/store/responseHandling/action';
import { getListExtractorSizes } from '@/services/api/extractor-sizes';
import { setExtractorSizes, setIsExtractorSizesLoadingState, setCursorPaginationState } from '@/store/extractor-sizes/slice';

export const toggleIsExtractorSizesLoadingStateAction = (isLoading: boolean) =>
    (dispatch: any) => {
        dispatch(setIsExtractorSizesLoadingState(isLoading));
    };

export const getExtractorSizesAction = (): AppThunk =>
    async (dispatch, getState) => {
        const {
            extractorSizesState: {
                cursorPaginationState: { pageSize, nextPageToken }
            },
        } = getState();

        try {
            const response = await getListExtractorSizes({
                pageSize,
                pageToken: nextPageToken
            });
            if (response.status === 200) {
                const extractorSizes = response.data.extractorSizes
                    .filter(size => size.enabled)
                    .sort((a, b) => a.sortOrder - b.sortOrder);

                dispatch(setExtractorSizes(extractorSizes));
                dispatch(setCursorPaginationState({ nextPageToken: response.data.nextPageToken ?? null }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        } finally {
            dispatch(toggleIsExtractorSizesLoadingStateAction(false));
        }
    };

