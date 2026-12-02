
import { AppThunk } from '@/store';
import { handleErrorAction } from '@/store/responseHandling/action';
import { getListTransformerSizes } from '@/services/api/transformer-sizes';
import { setTransformerSizes, setIsTransformerSizesLoadingState, setCursorPaginationState } from '@/store/transformer-sizes/slice';

export const toggleIsTransformerSizesLoadingStateAction = (isLoading: boolean) =>
    (dispatch: any) => {
        dispatch(setIsTransformerSizesLoadingState(isLoading));
    };

export const getTransformerSizesAction = (): AppThunk =>
    async (dispatch, getState) => {
        const {
            transformerSizesState: {
                cursorPaginationState: { pageSize, nextPageToken }
            },
        } = getState();

        try {
            const response = await getListTransformerSizes({
                pageSize,
                pageToken: nextPageToken
            });
            if (response.status === 200) {
                const transformerSizes = response.data.transformerSizes
                    .filter(size => size.enabled)
                    .sort((a, b) => a.sortOrder - b.sortOrder);

                dispatch(setTransformerSizes(transformerSizes));
                dispatch(setCursorPaginationState({ nextPageToken: response.data.nextPageToken ?? null }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        } finally {
            dispatch(toggleIsTransformerSizesLoadingStateAction(false));
        }
    };
