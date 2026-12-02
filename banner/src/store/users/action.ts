import dayjs from 'dayjs';
import { AppThunk } from '@/store';
import { sortByKey } from '@/utils/array';
import { MfaType } from '@/enums/mfa-type';
import { UserRole } from '@/enums/user-roles';
import { emitEvent } from '@/hooks/useEventBus';
import { setFaroBaseContext } from '@/utils/faro';
import { setNewRelicBaseContext } from '@/utils/newrelic';
import { User, UserManagement } from '@/models/User';
import { getCookie, setCookie } from '@/utils/cookie';
import { UserRoleCode } from '@/enums/user-role-codes';
import { getAuthUserAction, signupRequestAction } from '@/store/auth/action';
import { handleErrorAction, handleSuccessAction } from '@/store/responseHandling/action';
import { getForId, getList, getSiteUserForId, create, update, remove, updateMyAccountUser, getMyAccountUser, updateMFAType } from '@/services/api/users';
import { setCursorPaginationState, setUsers, setCurrentUser, setMyAccountUser, setIsLoading, setOrgLevelRoles, setSiteLevelRoles, setAccessibleSites, setActiveSiteId, setFormState, FormAction, setMyAccountActiveTabIndexState, setCurrentUserManagementUser, setUserManagementLoading, setUserManagementFormState, setUserManagementTableState, setMFATypeState } from '@/store/users/slice';

export type UserType = Pick<User, 'email' | 'firstName' | 'lastName' | 'timezoneIdentifier' | 'roles' | 'notificationSubscriptions'>;

export const toggleIsLoadingAction = (isLoading: boolean) =>
    (dispatch: any) => {
        dispatch(setIsLoading(isLoading));
    };

export const setFormAction = (formAction: FormAction) =>
    (dispatch: any) => {
        dispatch(setFormState(formAction));
    };

export const setOrgLevelRolesAction = (orgLevelRoles: Array<UserRole>) =>
    (dispatch: any) => {
        dispatch(setOrgLevelRoles(orgLevelRoles));
    };

//TODO: Need to remove APp thunk from here.
export const setMyAccountActiveTabIndexAction = (activeIndex?: number): AppThunk =>
    (dispatch, getState) => {
        const tabs = ['user-profile', 'notification-settings', 'multi-factor-authentication'];
        const tabFromUrl = new URLSearchParams(window.location.search).get('tab');
        const indexFromUrl = tabs.indexOf(tabFromUrl || '');
        const finalIndex = activeIndex ?? (indexFromUrl !== -1 ? indexFromUrl : 0);
        const { usersState: { myAccountActiveTabIndex } } = getState();
        if (myAccountActiveTabIndex === finalIndex) return;
        dispatch(setMyAccountActiveTabIndexState(finalIndex));
        if (tabs[finalIndex] !== tabFromUrl) {
            emitEvent('URL_QUERY_SET', { key: 'tab', value: tabs[finalIndex] });
        }
    };

export const setCurrentSiteUserAction = (userMatch: User) =>
    (dispatch: any) => {
        dispatch(setCurrentUserManagementUser(userMatch));
        emitEvent('URL_QUERY_SET', { key: 'editid', value: userMatch?.id });
    };

export const toggleSiteUserLoadingAction = (isLoading: boolean) =>
    (dispatch: any) => {
        dispatch(setUserManagementLoading(isLoading));
    };

export const setSiteUserFormAction = (action: FormAction) =>
    (dispatch: any) => {
        dispatch(setUserManagementFormState(action));
    };

export const setSiteUserTableStateAction = (
    activeId: number | string | null,
    pagination: { pageIndex: number; pageSize: number } | null,
    sorting: Array<{ desc: boolean; id: string }> | null
): AppThunk =>
    async (dispatch) =>
        dispatch(setUserManagementTableState({ activeId, pagination, sorting }));


export const getUserForIdAction = (userId?: number): AppThunk =>
    async (dispatch, getState) => {
        const { translationState: { translations } } = getState();

        try {

            if (!userId) {
                dispatch(getAuthUserAction());
                const { authState: { authUser } } = getState();
                userId = Number(authUser?.sub);
            }

            const response = await getForId(userId);
            if (response.status === 200) {
                if (Object.keys(response.data.websites).length === 0) {
                    throw new Error(translations.signIn!.unableToVerifyCredentials);
                }
                dispatch(setCurrentUser(response.data));
                dispatch(setOrgLevelRoles(response.data.websiteRoles[''])); //org level roles
                const userAccessibleSites = Object.keys(response.data.websites)
                    .filter((siteId: string) => response.data.websites[siteId]?.enabled) //
                    .map((siteId: string) => {
                        const { domainName, name, enabled, websiteId } = response.data.websites[siteId];

                        return {
                            siteId,
                            id: websiteId,
                            domainName,
                            name,
                            enabled
                        };
                    });

                const sortedWebsites = sortByKey(userAccessibleSites.flat(), 'name');

                let activeSiteId = getCookie('siteId') as string;
                const { usersState: { orgLevelRoles } } = getState();

                if ([UserRole.ROLE_SUPERUSER, UserRole.ROLE_DEVELOPER].some((role) => orgLevelRoles?.includes(role))) {
                    dispatch(setAccessibleSites([]));
                    dispatch(setSiteLevelRoles([])); // site level roles
                } else if (response.data.websites[activeSiteId]) {
                    dispatch(setAccessibleSites(sortedWebsites));
                    dispatch(setSiteLevelRoles(response.data.websiteRoles[activeSiteId])); // site level roles
                } else {
                    activeSiteId = userAccessibleSites[0].siteId;
                    setCookie('siteId', activeSiteId, { daysToExpire: 365, secure: true, sameSite: 'Lax' });
                    dispatch(setAccessibleSites(sortedWebsites));
                    dispatch(setSiteLevelRoles(response.data.websiteRoles[activeSiteId])); // site level roles
                }
                dispatch(setActiveSiteId(response.data.websites[activeSiteId]?.enabled ? activeSiteId : sortedWebsites[0]?.siteId ?? null));

                const { usersState: { siteLevelRoles } } = getState();
                let assignedRole: UserRoleCode = UserRoleCode.ROLE_BASE;

                if (orgLevelRoles?.includes(UserRole.ROLE_DEVELOPER)) {
                    assignedRole = UserRoleCode.ROLE_DEVELOPER;
                } else if (orgLevelRoles?.includes(UserRole.ROLE_SUPERUSER)) {
                    assignedRole = UserRoleCode.ROLE_SUPERUSER;
                } else if (siteLevelRoles?.includes(UserRole.ROLE_BILLING)) {
                    assignedRole = UserRoleCode.ROLE_BILLING;
                } else if (siteLevelRoles?.includes(UserRole.ROLE_MASTER)) {
                    assignedRole = UserRoleCode.ROLE_MASTER;
                } else if (siteLevelRoles?.includes(UserRole.ROLE_TECHNICAL)) {
                    assignedRole = UserRoleCode.ROLE_TECHNICAL; //To Support SMC roles
                }

                const encodedFrontToken = getCookie('front-token');
                if (encodedFrontToken) {
                    const decodedToken = JSON.parse(Buffer.from(encodedFrontToken as string, 'base64').toString('utf-8'));
                    const expiry = dayjs.unix(decodedToken.up.exp).add(2, 'hour').toDate().toUTCString();

                    setCookie('_rk', assignedRole, { expires: expiry, secure: true, sameSite: 'Lax' });
                    const observabilityUserContext = {
                        userId: decodedToken.up.sub,
                        orgLevelRoles: orgLevelRoles?.map(role => role.toString()),
                        siteLevelRoles: siteLevelRoles?.map(role => role.toString()),
                    };

                    setFaroBaseContext(observabilityUserContext);
                    setNewRelicBaseContext(observabilityUserContext);
                }
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true, throwError: true }));
        } finally {
            dispatch(toggleIsLoadingAction(false));
        }
    };

export const getSiteUsersAction = (): AppThunk =>
    async (dispatch, getState) => {
        const {
            websitesState: { selectedWebsite: { siteId } }
        } = getState();

        try {
            let pageToken: string | null = null;
            const allSiteUsers: User[] = [];

            do {
                const { usersState: { cursorPaginationState: { pageSize, nextPageToken } } } = getState();
                const response = await getList(siteId, { pageSize, pageToken: nextPageToken });

                if (response.status === 200) {
                    allSiteUsers.push(...response.data.users);
                    pageToken = response.data.nextPageToken || null;
                    dispatch(setCursorPaginationState({ nextPageToken: pageToken }));
                }
            } while (pageToken);

            dispatch(setUsers(allSiteUsers));
        } catch (err) {
            dispatch(setCursorPaginationState({ nextPageToken: null }));
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        } finally {
            dispatch(toggleSiteUserLoadingAction(false));
        }
    };

export const getSiteUserForIdAction = (userId: number): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } } } = getState();
        try {
            const response = await getSiteUserForId(siteId, userId);
            if (response.status === 200) {
                dispatch(setCurrentUserManagementUser(response.data));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
    };

export const createSiteUserAction = (user: UserManagement): AppThunk =>
    async (dispatch, getState) => {
        const {
            usersState: { users },
            translationState: { translations },
            websitesState: { selectedWebsite: { siteId } },
        } = getState();

        try {
            const response = await create(siteId, user);
            if (response.status === 200) {
                if (response.data?.invitationAcceptedAt === null) {
                    await dispatch(signupRequestAction(user.email));
                }
                dispatch(setUsers([...users, response.data]));
                dispatch(setSiteUserTableStateAction(response.data.id, null, null));
                dispatch(handleSuccessAction({
                    messages: [
                        response.data?.invitationAcceptedAt === null
                            ? translations.userManagement!.createFormSnackbarsuccessLabel
                            : translations.userManagement!.addExistingUsertoNewSiteSuccessLabel
                    ]
                }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, throwError: true }));
        }
    };

export const updateSiteUserAction = (id: number, user: UserManagement): AppThunk =>
    async (dispatch, getState) => {
        const {
            usersState: { users },
            translationState: { translations },
            websitesState: { selectedWebsite: { siteId } },
        } = getState();

        try {
            const response = await update(siteId, id, user);
            if (response.status === 200) {
                dispatch(setUsers(users.map(u => u.id === id ? { ...u, ...response.data } : u)));
                dispatch(setSiteUserTableStateAction(id, null, null));
                dispatch(handleSuccessAction({
                    messages: [translations.userManagement!.editFormSnackbarSuccessLabel]
                }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, throwError: true }));
        }
    };

export const removeSiteUserAction = (id: number): AppThunk =>
    async (dispatch, getState) => {
        const {
            usersState: { users },
            translationState: { translations },
            websitesState: { selectedWebsite: { siteId } },
        } = getState();

        try {
            const response = await remove(siteId, id);
            if (response.status === 200) {
                dispatch(setUsers(users.filter(u => u.id !== id)));
                dispatch(setSiteUserTableStateAction(-1, null, null));
                dispatch(handleSuccessAction({
                    severity: 'info',
                    messages: [translations.userManagement!.deleteDialogSnackbarSuccessLabel]
                }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
    };

export const getMyAccountUserAction = (): AppThunk =>
    async (dispatch) => {
        try {
            const response = await getMyAccountUser();
            if (response.status === 200) {
                dispatch(setMyAccountUser(response.data));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        } finally {
            dispatch(toggleIsLoadingAction(false));
        }
    };

export const updateMyAccountUserAction = (user: UserType): AppThunk =>
    async (dispatch, getState) => {
        const { translationState: { translations } } = getState();
        try {
            const response = await updateMyAccountUser(user);
            if (response.status === 200) {
                await dispatch(getMyAccountUserAction());
                dispatch(handleSuccessAction({
                    messages: [translations.myAccount!.editFormSnackbarSuccessLabel]
                }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, throwError: true }));
        }
    };

export const updateMFATypeAction = (mfaType: MfaType[]): AppThunk =>
    async (dispatch, getState) => {
        const { translationState: { translations } } = getState();
        try {
            const response = await updateMFAType(mfaType);
            if (response.status === 204) {
                dispatch(setMFATypeState(mfaType));
                await dispatch(getMyAccountUserAction());
                dispatch(handleSuccessAction({
                    messages: [translations.myAccount!.mfaTypeSnackbarSuccessLabel]
                }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true, throwError: true }));
        }
    };
