import { Feed } from '@/models/Feeds';
import { isUrlExist } from '@/utils/url';
import { sortByKey } from '@/utils/array';
import { setCookie } from '@/utils/cookie';
import { Website } from '@/models/Websites';
import { UserRole } from '@/enums/user-roles';
import { AppDispatch, AppThunk } from '@/store';
import { emitEvent } from '@/hooks/useEventBus';
import { FeedNameType } from '@/enums/feed-name-type';
import { setFaroBaseContext } from '@/utils/faro/context';
import { broadcastMessage } from '@/hooks/useBroadcastChannel';
import { getPriorityTypes } from '@/services/api/priority-types';
import { setNewRelicBaseContext } from '@/utils/newrelic/context';
import { getAllSitesFeedsListAction } from '@/store/feeds/action';
import { getForId, getList, update } from '@/services/api/websites';
import { getList as getCurrencies } from '@/services/api/currencies';
import { getLocalStorageItem, setLocalStorageItem } from '@/utils/localStorage';
import { getWindowItem, setWindowItem, WindowStateType } from '@/store/windowStore';
import { handleErrorAction, handleSuccessAction } from '@/store/responseHandling/action';
import { setIsLoadingState, setKeyword, setSelectedWebsite, setWebsites, setFormState, FormAction, setSiteInfoActiveTabIndex, setCatelogWebsites, setCursorPaginationState, setPriorityTypes, setIsPriorityTypesLoadingState, setCurrencies, setIsCurrenciesLoadingState } from '@/store/websites/slice';

export const toggleIsLoadingAction = (isLoading: boolean) =>
    (dispatch: any) => {
        dispatch(setIsLoadingState(isLoading));
    };

export const toggleIsPriorityTypesLoadingAction = (isLoading: boolean) =>
    (dispatch: any) => {
        dispatch(setIsPriorityTypesLoadingState(isLoading));
    };

export const toggleIsCurrenciesLoadingAction = (isLoading: boolean) =>
    (dispatch: any) => {
        dispatch(setIsCurrenciesLoadingState(isLoading));
    };

export const setFormAction = (formAction: FormAction) =>
    (dispatch: any) => {
        dispatch(setFormState(formAction));
    };
// This below code manages the tab index change for the Site Information section
export const setSiteInfoActiveTabIndexAction = (activeIndex?: number) =>
    (dispatch: any) => {
        const tabs = ['site-info', 'implementation', 'notes', 'engineering-zone'];
        const tabFromUrl = new URLSearchParams(window.location.search).get('tab');
        const indexFromUrl = tabs.indexOf(tabFromUrl || '');
        const finalIndex = activeIndex ?? (indexFromUrl !== -1 ? indexFromUrl : 0);

        dispatch(setSiteInfoActiveTabIndex(finalIndex));
        emitEvent('URL_QUERY_SET', { key: 'tab', value: tabs[finalIndex] });
    };

export const setSelectedWebsitesAction = (
    websites: Array<Pick<Website, 'id' | 'siteId' | 'domainName' | 'name' | 'enabled'>>,
    siteId: string | null
): AppThunk =>
    async (dispatch: any, getState: any) => {
        const { translationState: { translations } } = getState();
        const websitesMapBySiteId: WindowStateType['websitesMapBySiteId'] = websites.reduce((
            acc: { [key: string]: Pick<Website, 'id' | 'siteId' | 'domainName' | 'name' | 'enabled'> },
            curr: Pick<Website, 'id' | 'siteId' | 'domainName' | 'name' | 'enabled'>
        ) => {
            acc[curr.siteId] = curr;
            return acc;
        }, {});

        setWindowItem('websitesMapBySiteId', websitesMapBySiteId);
        dispatch(setWebsites(websites));
        const website = websitesMapBySiteId?.[String(siteId)] || websites[0];
        if (!isUrlExist('search-preview')) {
            setCookie('siteId', website.siteId, { daysToExpire: 365, secure: true, sameSite: 'Lax' });
            const observabilitySiteContext = {
                siteId: website.siteId,
                siteDomainName: website.domainName,
                websiteId: website.id.toString()
            };

            setFaroBaseContext(observabilitySiteContext);
            setNewRelicBaseContext(observabilitySiteContext);
        }

        try {
            const response = await getForId(website.siteId);
            if (response.status === 200) {
                dispatch(setSelectedWebsite(response.data));
                dispatch(toggleIsLoadingAction(false));
                if (getLocalStorageItem('WebsiteSelection_IsNotified') === false) {
                    setLocalStorageItem('WebsiteSelection_IsNotified', true);
                    dispatch(handleSuccessAction({
                        messages: [
                            translations.websiteSelector!.selectionSuccessLabel
                                .replace('__selectedWebsite__', website.name)
                                .replace('__selectedWebsiteId__', website.siteId)
                        ]
                    }));
                }
            }
        }
        catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
    };

export const setWebsiteAction = (website: Website) =>
    (dispatch: AppDispatch) => {
        dispatch(setSelectedWebsite(website));
    };

export const setKeywordAction = (keyword: string | null) =>
    (dispatch: AppDispatch) => {
        dispatch(setKeyword(keyword));
    };

export const setSelectedWebsiteAction = (siteId: string) =>
    () => {
        setLocalStorageItem('WebsiteSelection_IsNotified', false);
        setCookie('siteId', siteId, { daysToExpire: 365, secure: true, sameSite: 'Lax' });
        broadcastMessage('CHANGE_WEBSITE'); //send broadcast message to reload other tabs
    };

export const getWebsitesAction = (siteId: string | null, params?: { [key: string]: string }): AppThunk =>
    async (dispatch, getState) => {
        try {
            const {
                usersState: { orgLevelRoles, accessibleSites },
            } = getState();

            let allWebsites: Array<Pick<Website, 'id' | 'siteId' | 'domainName' | 'name' | 'enabled'>> = [];

            if (orgLevelRoles?.length === 0) {
                allWebsites = accessibleSites || [];
            }
            else if (
                orgLevelRoles?.includes(UserRole.ROLE_SUPERUSER)
                || orgLevelRoles?.includes(UserRole.ROLE_DEVELOPER)
            ) {
                let pageToken: string | null = null;
                do {
                    const {
                        websitesState: { cursorPaginationState: { pageSize, nextPageToken } }
                    } = getState();

                    const response = await getList({ ...params, pageSize, pageToken: nextPageToken });

                    if (response.status === 200) {
                        allWebsites.push(...response.data.websites);
                        pageToken = response.data.nextPageToken || null;
                        dispatch(setCursorPaginationState({ nextPageToken: pageToken }));
                    }
                } while (pageToken);
            }

            const sortedWebsites = sortByKey(allWebsites.flat(), 'name');
            await dispatch(setSelectedWebsitesAction(sortedWebsites, siteId));
        } catch (err) {
            dispatch(setCursorPaginationState({ nextPageToken: null }));
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true, throwError: true }));
        }
    };

export const updateWebsiteAction = (website: Website): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } }, translationState: { translations } } = getState();
        try {
            const response = await update(siteId, website);
            if (response.status === 200) {
                dispatch(setSelectedWebsite({ ...website, ...response.data }));
                dispatch(handleSuccessAction({
                    messages: [translations.websiteInfo!.editFormSnackbarSuccessLabel]
                }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
    };

export const buildCatelogWebsitesListAction = (): AppThunk =>
    async (dispatch, getState) => {

        try {
            const { websitesState: { websites } } = getState();
            const websitesMapBySiteId = getWindowItem('websitesMapBySiteId');
            const allSiteFeeds = await dispatch(getAllSitesFeedsListAction()) as unknown as Feed[];

            // Build feeds grouped by websiteId
            const feedsByWebsiteId: Record<number, Feed[]> = allSiteFeeds.reduce((acc, feed) => {
                (acc[feed.websiteId] ||= []).push(feed);
                return acc;
            }, {} as Record<number, Feed[]>);

            // Filter siteIds that are catalogue websites
            const catelogWebsites = websites
                .filter((siteId) => {
                    const website = websitesMapBySiteId?.[siteId];
                    if (!website) return false;

                    const feeds = feedsByWebsiteId[website.id] || [];
                    return feeds.some((feed) => feed.name === FeedNameType.CATALOG);
                });
            dispatch(setCatelogWebsites(catelogWebsites));
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
    };

export const getPriorityTypesAction = (): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } } } = getState();
        try {
            const response = await getPriorityTypes({ siteId });
            if (response.status === 200) {
                dispatch(setPriorityTypes(response.data));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true, throwError: true }));
        } finally {
            dispatch(toggleIsPriorityTypesLoadingAction(false));
        }
    };

export const getCurrenciesAction = (): AppThunk =>
    async (dispatch) => {
        try {
            const response = await getCurrencies();
            if (response.status === 200) {
                dispatch(setCurrencies(response.data.currencies ?? []));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        } finally {
            dispatch(toggleIsCurrenciesLoadingAction(false));
        }
    };
