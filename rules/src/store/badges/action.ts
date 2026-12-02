import { AppThunk } from '@/store';
import { Badge } from '@/models/Badge';
import { emitEvent } from '@/hooks/useEventBus';
import { handleErrorAction, handleSuccessAction } from '@/store/responseHandling/action';
import { create, getList, getLocations, getTemplates, remove, reorder, update, linkBadgeLocation } from '@/services/api/badges';
import { setBadges, setCurrentBadge, setIsLoadingState, FormAction, setFormState, setTableState, setTemplateAndLocations, setIsLoadingFieldValuesState, setSectionBadges, setBadgesActiveTabIndexState } from '@/store/badges/slice';

export const setCurrentBadgeAction = (badge: Badge) =>
    (dispatch: any) => {
        dispatch(setCurrentBadge(badge));
        emitEvent('URL_QUERY_SET', { key: 'editid', value: badge?.id });
    };

export const toggleIsLoadingAction = (isLoading: boolean) =>
    (dispatch: any) => {
        dispatch(setIsLoadingState(isLoading));
    };

export const toggleIsLoadingFieldValuesAction = (isLoading: boolean) =>
    (dispatch: any) => {
        dispatch(setIsLoadingFieldValuesState(isLoading));
    };

export const setBadgesActiveTabIndexAction = (activeIndex?: number): AppThunk =>
    (dispatch: any, getState) => {
        const { badgesState: { sectionBadges } } = getState();

        const tabs = Object.keys(sectionBadges).map(location => {
            const tab = location.split('/')[1];
            return tab === 'callout' ? 'callout' : `${tab}-position`;
        });
        if (tabs.length === 0) {
            return;
        }
        const tabFromUrl = new URLSearchParams(window.location.search).get('tab');
        const indexFromUrl = tabs.indexOf(tabFromUrl || '');
        const finalIndex = activeIndex ?? (indexFromUrl !== -1 ? indexFromUrl : 0);

        dispatch(setBadgesActiveTabIndexState(finalIndex));
        emitEvent('URL_QUERY_SET', { key: 'tab', value: tabs[finalIndex] });
    };

export const setTableStateAction = (activeId: number | string | null): AppThunk =>
    async (dispatch: any) =>
        dispatch(setTableState(activeId));

export const setFormAction = (formAction: FormAction) =>
    (dispatch: any) => {
        dispatch(setFormState(formAction));
    };

export const setBadgesActiveTabByLocationAction = (location: string): AppThunk =>
    (dispatch, getState) => {
        const { badgesState: { sectionBadges } } = getState();
        dispatch(
            setBadgesActiveTabIndexAction(
                Object.keys(sectionBadges).indexOf(location)
            )
        );
    };

export const getBadgesAction = (): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } } } = getState();
        try {
            const response = await getList(siteId);
            if (response.status === 200) {
                dispatch(setBadges(response.data));
                dispatch(setBadgesActiveTabIndexAction());
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        } finally {
            dispatch(toggleIsLoadingAction(false));
        }
    };

export const createBadgeAction = (newBadge: Omit<Badge, 'id'>): AppThunk =>
    async (dispatch, getState) => {
        const {
            websitesState: { selectedWebsite: { siteId } },
            translationState: { translations }
        } = getState();
        try {
            const response = await create(siteId, newBadge);
            if (response.status === 200) {
                dispatch(setTableStateAction(response.data.id));
                await dispatch(getBadgesAction());
                await dispatch(setBadgesActiveTabByLocationAction(newBadge.location));
                dispatch(handleSuccessAction({
                    messages: [translations.badges!.createFormSnackbarsuccessLabel]
                }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, throwError: true }));
        }
    };

export const updateBadgeAction = (badge: Badge): AppThunk =>
    async (dispatch, getState) => {
        const {
            websitesState: { selectedWebsite: { siteId } },
            translationState: { translations },
        } = getState();
        try {
            const response = await update(siteId, badge);
            if (response.status === 200) {
                dispatch(setTableStateAction(badge.id));
                await dispatch(getBadgesAction());
                await dispatch(setBadgesActiveTabByLocationAction(badge.location));
                dispatch(handleSuccessAction({
                    messages: [translations.badges!.editFormSnackbarSuccessLabel]
                }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, throwError: true }));
        }
    };

export const reorderBadgeAction = (newOrderBadges: Badge[], location: string): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } }, translationState: { translations } } = getState();
        try {
            dispatch(setSectionBadges({ badges: newOrderBadges, location }));
            const newOrder = newOrderBadges.map(d => d.id);
            const response = await reorder(siteId, newOrder, location);
            if (response.status === 200) {
                await dispatch(setBadgesActiveTabByLocationAction(location));
                await dispatch(getBadgesAction());
                dispatch(handleSuccessAction({
                    severity: 'info',
                    messages: [translations.badges!.reorderFormSnackbackSucessLabel]
                }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true, throwError: true }));
        }
    };

export const removeBadgeAction = (badgeId: number): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } }, translationState: { translations } } = getState();
        try {
            const response = await remove(siteId, badgeId);
            if (response.status === 200) {
                await dispatch(getBadgesAction());
                dispatch(handleSuccessAction({
                    severity: 'info',
                    messages: [translations.badges!.deleteDialogSnackbarSuccessLabel]
                }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
    };

export const getTemplatesAndLocationsAction = (): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } } } = getState();
        try {
            const [templates, locations] = await Promise.all([getTemplates(siteId), getLocations(siteId)]);
            if (templates.status === 200 && locations.status === 200) {
                dispatch(setTemplateAndLocations({
                    templates: templates.data,
                    locations: locations.data?.[0]?.locations ?? []
                }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
    };

export const linkGlobalLocationToBadgeAction = (): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } } } = getState();
        try {
            const response = await getLocations(siteId);
            if (response.status === 200) {
                await linkBadgeLocation(siteId, response.data[0].id);
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: false }));
        }
    };
