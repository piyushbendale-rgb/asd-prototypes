import { AppThunk } from '@/store';
import { emitEvent } from '@/hooks/useEventBus';
import { ProductFilter } from '@/models/ProductFilter';
import { FeedFormatType } from '@/enums/feed-format-type';
import { setDataSourcesConnectedAction } from '@/store/feeds/action';
import { handleErrorAction, handleSuccessAction } from '@/store/responseHandling/action';
import { getList, getForId, create, update, remove } from '@/services/api/product-filters';
import { setProductFilters, setCurrentProductFilter, setIsLoadingState, FormAction, setFormState, setTableState, setDataTransformActiveTabIndex } from '@/store/product-filters/slice';

export const setCurrentProductFilterAction = (productFilter: ProductFilter | null) =>
    (dispatch: any) => {
        dispatch(setCurrentProductFilter(productFilter));
        emitEvent('URL_QUERY_SET', { key: 'editid', value: productFilter?.id });
    };

export const toggleIsLoadingAction = (isLoading: boolean) =>
    (dispatch: any) => {
        dispatch(setIsLoadingState(isLoading));
    };
// This below code manages the tab index change for the Data Transformations section
export const setDataTransformActiveTabIndexAction = (activeIndex?: number) =>
    (dispatch: any) => {
        const tabs = ['record', 'field'];
        const tabFromUrl = new URLSearchParams(window.location.search).get('tab');
        const indexFromUrl = tabs.indexOf(tabFromUrl || '');
        const finalIndex = activeIndex ?? (indexFromUrl !== -1 ? indexFromUrl : 0);
        dispatch(setDataTransformActiveTabIndex(finalIndex));
        emitEvent('URL_QUERY_SET', { key: 'tab', value: tabs[finalIndex] });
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

export const getProductFiltersAction = (): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } } } = getState();
        try {
            const response = await getList(siteId);
            if (response.status === 200) {
                dispatch(setProductFilters(response.data.recordModifiers));
                //Checking if atleast one supplemental feed data source (data connector) is present.
                if (response.data.recordModifiers.some(item => item.class === 'ExternalFields')) {
                    dispatch(setDataSourcesConnectedAction(FeedFormatType.SUPPLEMENTAL));
                }
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        } finally {
            dispatch(toggleIsLoadingAction(false));
        }
    };

export const getProductFilterForIdAction = (keywordId: number): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } } } = getState();
        try {
            const response = await getForId(siteId, keywordId);
            if (response.status === 200) {
                dispatch(setCurrentProductFilter(response.data));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        } finally {
            dispatch(toggleIsLoadingAction(false));
        }
    };

export const createProductFilterAction = (newProductFilter: ProductFilter): AppThunk =>
    async (dispatch, getState) => {
        const {
            translationState: { translations },
            productFiltersState: { productFilters },
            websitesState: { selectedWebsite: { siteId } },
        } = getState();

        try {
            const response = await create(siteId, newProductFilter);
            if (response.status === 200) {
                dispatch(setTableStateAction(response.data.id ?? null, null, null));
                dispatch(setProductFilters([...productFilters, response.data]));
                dispatch(handleSuccessAction({
                    messages: [translations.productFilters!.createFormSnackbarsuccessLabel]
                }));
                return response.data.id;
            }
        } catch (err) {
            return dispatch(handleErrorAction({ error: err as Error, throwError: true }));
        }
    };

export const updateProductFilterAction = (filterId: number, newProductFilter: ProductFilter): AppThunk =>
    async (dispatch, getState) => {
        const {
            translationState: { translations },
            productFiltersState: { productFilters },
            websitesState: { selectedWebsite: { siteId } },
        } = getState();

        try {
            const response = await update(siteId, filterId, newProductFilter);
            if (response.status === 200) {
                dispatch(setTableStateAction(filterId, null, null));
                dispatch(setProductFilters(productFilters.map(pf => pf.id === filterId ? response.data : pf)));
                dispatch(handleSuccessAction({
                    messages: [translations.productFilters!.editFormSnackbarSuccessLabel]
                }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, throwError: true }));
        }
    };

export const removeProductFilterAction = (filterId: number): AppThunk =>
    async (dispatch, getState) => {
        const {
            translationState: { translations },
            productFiltersState: { productFilters },
            websitesState: { selectedWebsite: { siteId } },
        } = getState();

        try {
            const response = await remove(siteId, filterId);
            if (response.status === 200) {
                dispatch(setTableStateAction(-1, null, null));
                dispatch(setProductFilters(productFilters.filter(pf => pf.id !== filterId)));
                dispatch(handleSuccessAction({
                    severity: 'info',
                    messages: [translations.productFilters!.deleteDialogSnackbarSuccessLabel]
                }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
    };
