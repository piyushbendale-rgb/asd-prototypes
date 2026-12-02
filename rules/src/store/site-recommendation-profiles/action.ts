import { AppThunk } from '@/store';
import { emitEvent } from '@/hooks/useEventBus';
import { delayWithSignal, resolveBatchDelayMs } from '@/utils/generic';
import SearchConfigurationName from '@/enums/search-configuration-name';
import { SiteRecommendationProfile } from '@/models/SiteRecommendationProfiles';
import { setEditorHeaderValuesAction } from '@/store/site-recommendation-editor/action';
import { handleErrorAction, handleSuccessAction } from '@/store/responseHandling/action';
import { create, createMany, getList, remove, update } from '@/services/api/site-recommendations-profiles';
import { getSiteRecommendationTemplateParameters, getSiteRecommendationTemplates, publishProfileUpdated } from '@/services/api/boost-admin';
import { setPreviewBrandsAction, setPreviewCategoriesAction, setPreviewSearchTermAction } from '@/store/site-recommendation-products/action';
import { setRecommendations, setCurrentRecommendation, setIsLoadingState, FormAction, setFormState, setTableState, setOpenDiscardDialogWhenClickedOnName, setSelectedTemplateParameters, setSiteRecommendationTemplates, setCursorPaginationState, setCreateDraft } from '@/store/site-recommendation-profiles/slice';

export const setCurrentRecommendationAction = (recommendation: SiteRecommendationProfile): AppThunk =>
    (dispatch) => {
        dispatch(setCurrentRecommendation(recommendation));
        dispatch(setEditorHeaderValuesAction({
            label: recommendation.label,
            placement: recommendation.placement,
            recType: recommendation.recType,
            trendingType: recommendation.trendingType ?? '',
            customType: recommendation.customType ?? '',
        }));
        dispatch(setPreviewCategoriesAction(recommendation.presets?.categories ?? []));
        dispatch(setPreviewBrandsAction(recommendation.presets?.brands ?? []));
        dispatch(setPreviewSearchTermAction(recommendation.presets?.searchTerm ?? ''));
        emitEvent('URL_QUERY_SET', { key: 'editid', value: recommendation?.id });
    };

export const toggleIsLoadingAction = (isLoading: boolean): AppThunk =>
    (dispatch) => {
        dispatch(setIsLoadingState(isLoading));
    };

export const openDiscardDialogWhenClickedOnNameAction = (): AppThunk =>
    (dispatch) => {
        dispatch(setOpenDiscardDialogWhenClickedOnName(true));
    };

export const closeDiscardDialogWhenClickedOnNameAction = (): AppThunk =>
    (dispatch) => {
        dispatch(setOpenDiscardDialogWhenClickedOnName(false));
    };

export const setCreateDraftAction = (draft: SiteRecommendationProfile | null): AppThunk =>
    (dispatch) => {
        dispatch(setCreateDraft(draft));
    };

export const setTableStateAction = (
    activeId: number | string | null,
    pagination: { pageIndex: number; pageSize: number } | null,
    sorting: Array<{ desc: boolean, id: string }> | null): AppThunk =>
    async (dispatch: any) =>
        dispatch(setTableState({ activeId, pagination, sorting }));

export const setFormAction = (formAction: FormAction) =>
    (dispatch: any) => {
        dispatch(setFormState(formAction));
    };

export const getRecommendationsAction = (): AppThunk =>
    async (dispatch, getState) => {
        const {
            websitesState: { selectedWebsite: { siteId } },
            siteRecommendationProfilesState: { cursorPaginationState: { pageSize, nextPageToken } }
        } = getState();

        try {
            const response = await getList(siteId, {
                pageSize,
                pageToken: nextPageToken
            });
            if (response.status === 200) {
                // Bundle recType is no longer supported in athos
                const bundles = response.data.profiles.filter((bundle: SiteRecommendationProfile) => bundle.recType !== 'bundle');
                dispatch(setRecommendations(bundles));
                dispatch(setCursorPaginationState({ nextPageToken: response.data.nextPageToken ?? null }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        } finally {
            dispatch(toggleIsLoadingAction(false));
        }
    };

export const createRecommendationAction = (newRecommendation: SiteRecommendationProfile): AppThunk =>
    async (dispatch, getState) => {
        const {
            websitesState: { selectedWebsite: { siteId } },
            translationState: { translations },
            siteRecommendationProfilesState: { recommendations }
        } = getState();

        try {
            const response = await create(siteId, {
                ...newRecommendation
            });
            if (response.status === 200) {
                dispatch(setRecommendations([...recommendations, response.data]));
                dispatch(setTableStateAction(response.data.id ?? null, null, null));
                await dispatch(publishProfileUpdatedAction());
                dispatch(handleSuccessAction({
                    messages: [translations.recommendationProfiles!.createFormSnackbarsuccessLabel]
                }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, throwError: true }));
        }
    };

export const updateRecommendationAction = (recommendation: SiteRecommendationProfile): AppThunk =>
    async (dispatch, getState) => {
        const {
            websitesState: { selectedWebsite: { siteId } },
            usersState: { currentUser }, // TODO: Check this code when user state is implemented
            siteRecommendationProfilesState: { recommendations },
            translationState: { translations },
        } = getState();
        try {
            const response = await update(siteId, {
                ...recommendation,
                userId: currentUser?.id ?? -1,
            });
            if (response.status === 200) {
                dispatch(setRecommendations(recommendations.map(rec => rec.id === recommendation.id ? response.data : rec)));
                dispatch(setTableStateAction(recommendation.id!, null, null));
                await dispatch(publishProfileUpdatedAction());
                dispatch(handleSuccessAction({
                    messages: [translations.recommendationProfiles!.editFormSnackbarSuccessLabel]
                }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, throwError: true }));
        }
    };

export const removeRecommendationAction = (recommendationId: number): AppThunk =>
    async (dispatch, getState) => {
        const {
            websitesState: { selectedWebsite: { siteId } },
            translationState: { translations },
            siteRecommendationProfilesState: { recommendations },
        } = getState();
        try {
            const response = await remove(siteId, recommendationId);
            if (response.status === 200) {
                dispatch(setRecommendations(recommendations.filter(rec => rec.id !== recommendationId)));
                dispatch(setTableStateAction(-1, null, null));
                await dispatch(publishProfileUpdatedAction());
                dispatch(handleSuccessAction({
                    severity: 'info',
                    messages: [translations.recommendationProfiles!.deleteDialogSnackbarSuccessLabel]
                }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
    };

export const getSiteRecommendationTemplatesAction = (): AppThunk =>
    async (dispatch, getState) => {
        const {
            websitesState: { selectedWebsite: { siteId } },
        } = getState();
        try {
            const response = await getSiteRecommendationTemplates(siteId);
            if (response.status === 200) {
                dispatch(setSiteRecommendationTemplates(response.data));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
    };

export const getSiteRecommendationTemplateParametersAction = (templateName: string): AppThunk =>
    async (dispatch, getState) => {
        const {
            websitesState: { selectedWebsite: { siteId } },
            siteRecommendationProfilesState: { recommendationTemplates }
        } = getState();
        try {
            const isGlobal = recommendationTemplates.find(t => t.templateName === templateName)?.isGlobal ?? false;
            const params = new URLSearchParams();
            params.append('name', templateName);
            if (isGlobal) {
                params.append('isGlobal', 'true');
            }
            const response = await getSiteRecommendationTemplateParameters(siteId, params);
            if (response.status === 200) {
                dispatch(setSelectedTemplateParameters({
                    templateName,
                    params: response.data
                }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
    };

export const createManyRecommendationAction = (): AppThunk =>
    async (dispatch, getState) => {
        const {
            websitesState: { selectedWebsite: { siteId } },
            usersState: { currentUser },
            searchConfigurationsState: { searchConfigurations },
            siteRecommendationProfilesState: { recommendationTemplates },
            translationState: { translations },
        } = getState();
        const implementationType = searchConfigurations?.[SearchConfigurationName.IMPLEMENTATION_TYPE];
        let implementationTypeValues = [];
        if (implementationType?.value?.trim()) {
            try {
                implementationTypeValues = JSON.parse(implementationType.value);
            } catch (_err) {
                implementationTypeValues = [implementationType.value];
            }
        }
        const templates = recommendationTemplates.filter(t =>
            implementationTypeValues.find((integrationType: string) =>
                integrationType.toLowerCase().includes(t.integrationType.toLowerCase()) &&
                t.isGlobal
            ));
        const bundleVersionId = templates.length > 0 ? templates[0].activeVersionId : undefined;

        const profiles: SiteRecommendationProfile[] = [
            {
                'tag': 'home',
                'label': 'Home',
                'placement': 'home-page',
                'recType': 'session'
            },
            {
                'tag': 'similar',
                'label': 'Customers Also Viewed',
                'placement': 'product-page',
                'recType': 'similar'
            },
            {
                'tag': 'cross-sell',
                'label': 'Customers Also Bought',
                'placement': 'product-page',
                'recType': 'cross-sell'
            },
            {
                'tag': 'view-cart',
                'label': 'View Cart',
                'placement': 'cart-page',
                'recType': 'cart-cross-sell'
            },
            {
                'tag': 'no-results',
                'label': 'No Results',
                'placement': 'no-results-page',
                'recType': 'session'
            },
            {
                'tag': 'recently-viewed',
                'label': 'Recently Viewed',
                'placement': 'other',
                'recType': 'recently-viewed',
                'threshold': 1
            },
            {
                'tag': '404',
                'label': '404',
                'placement': '404-page',
                'recType': 'session'
            },
        ].map(profile => ({
            webSiteId: siteId,
            'boost': {
                'rules': []
            },
            'filter': {
                'rules': [],
                'multi': 'and'
            },
            precision: 'all',
            status: 'active',
            params: {},
            threshold: 4,
            bundleVersionId,
            userId: currentUser?.id ?? -1,
            ...profile,
        }));

        try {
            const response = await createMany(siteId, profiles);
            if (response.status === 200) {
                await delayWithSignal(resolveBatchDelayMs(process.env.NEXT_PUBLIC_SITE_RECS_BATCH_CREATE_DELAY_MS));
                await dispatch(getRecommendationsAction());
                await dispatch(publishProfileUpdatedAction());
                dispatch(handleSuccessAction({
                    messages: [translations.recommendationProfiles!.createManyFormSnackbarsuccessLabel]
                }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
    };

export const publishProfileUpdatedAction = (): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } } } = getState();
        try {
            await publishProfileUpdated(siteId);
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
    };
