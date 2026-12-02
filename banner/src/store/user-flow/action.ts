import { getCookie } from '@/utils/cookie';
import { AppThunk, RootState } from '@/store';
import { UserRole } from '@/enums/user-roles';
import { setUserflowInitialized } from '@/store/user-flow/slice';
import { handleErrorAction } from '@/store/responseHandling/action';
import { initUserflow, resetUserflow, setGroup, trackUserFlowEvent } from '@/utils/userflow';

export const setUserflowInitializedAction = (isUserflowInitialized: boolean | null) =>
    (dispatch: any) => {
        dispatch(setUserflowInitialized(isUserflowInitialized));
    };

export const initializeUserFlowAction = (action: 'SIGN_IN' | 'GOOGLE_SIGN_IN' | 'PAGE_REFRESH') =>
    (dispatch: any, getState: () => RootState) => {
        const { userFlowState: { isUserflowInitialized } } = getState();
        try {
            if (!isUserflowInitialized) {
                const {
                    usersState: { currentUser, orgLevelRoles, siteLevelRoles },
                    websitesState: { selectedWebsite },
                } = getState();

                const activeSite = selectedWebsite?.siteId !== '' ? selectedWebsite?.siteId : (getCookie('siteId') ?? 'abc');

                const userData: Record<string, string | number> = {
                    userId: currentUser?.id || '',
                    email: currentUser?.email || '',
                    name: currentUser?.firstName + ' ' + currentUser?.lastName || '',
                    firstName: currentUser?.firstName || '',
                    lastName: currentUser?.lastName || '',
                    ...([UserRole.ROLE_SUPERUSER, UserRole.ROLE_DEVELOPER].some((role) => orgLevelRoles?.includes(role))
                        ? { roles: orgLevelRoles?.join(',') || '' }
                        : { roles: `${activeSite} - ${siteLevelRoles?.join(',') || ''}` })
                };

                if (currentUser?.id) initUserflow(currentUser.id, userData);
                dispatch(setUserflowInitialized(true));
                if (action === 'SIGN_IN') dispatch(trackUserflowEventAction('login_successful', null, true));
                else if (action === 'GOOGLE_SIGN_IN') dispatch(trackUserflowEventAction('google_login_successful', null, true));
                else dispatch(trackUserflowEventAction('page_refresh'));
            }
        } catch (err) {
            dispatch(setUserflowInitialized(false));
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
    };

export const setUserFlowGroupAction = () =>
    (dispatch: any, getState: () => RootState) => {
        const { userFlowState: { isUserflowInitialized } } = getState();
        try {
            if (isUserflowInitialized) {
                const {
                    websitesState: { selectedWebsite },
                    feedsState: { firstFeed, dataSyncFeed },
                    searchConfigurationsState: { searchConfigurations },
                    featurePermissionsState: { featurePermissions }
                } = getState();

                const siteData: Record<string, string | number | Array<string>> = {
                    websiteId: selectedWebsite?.id || '',
                    siteId: selectedWebsite?.siteId || '',
                    name: selectedWebsite?.name || '',
                    domain: selectedWebsite?.domainName || '',
                    priorityType: selectedWebsite?.priorityType || '',
                    currencyCode: selectedWebsite?.currencyCode || '',
                    platform: selectedWebsite?.platform || '',
                    industry: selectedWebsite?.industry || '',
                    signed_up_at: selectedWebsite?.createdAt || '',
                    implementationType: searchConfigurations?.['implementationType']?.value || '',
                    manageFeatures: Object.keys(featurePermissions).filter((key) => featurePermissions[key] === true),
                    feedId: firstFeed?.id || '',
                    feedFormat: firstFeed?.format || '',
                    nextSync: dataSyncFeed?.nextIndexTime || '',
                    syncStatus: dataSyncFeed?.indexStatus || '',
                    lastSync: dataSyncFeed?.lastIndexed || '',
                    updateInterval: firstFeed?.updateIntervalMinutes || 0
                };

                setGroup(selectedWebsite?.siteId, siteData);
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
    };

export const trackUserflowEventAction = (
    event: string,
    attributes?: Record<string, any> | null,
    isUserOnlyEvent?: boolean
) =>
    (dispatch: any, getState: () => RootState) => {
        try {
            const { userFlowState: { isUserflowInitialized } } = getState();
            if (isUserflowInitialized) {
                trackUserFlowEvent(event, attributes, isUserOnlyEvent);
            }
        }
        catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
    };

export const resetUserflowEventAction = (): AppThunk =>
    async (dispatch: any, getState: () => RootState) => {
        try {
            const { userFlowState: { isUserflowInitialized } } = getState();
            if (isUserflowInitialized) {
                await resetUserflow();
            }
        }
        catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
    };
