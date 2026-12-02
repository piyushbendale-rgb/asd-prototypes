import delay from 'lodash/delay';
import Box from '@mui/material/Box';
import { useRouter } from 'next/router';
import { getCookie } from '@/utils/cookie';
import { UserRole } from '@/enums/user-roles';
import { SecretKey } from '@/enums/SecretKey';
import { useEventBus } from '@/hooks/useEventBus';
import { getFeedsAction } from '@/store/feeds/action';
import { getFieldsAction } from '@/store/fields/action';
import { isUrlExist, getParamFromURL } from '@/utils/url';
import { getUserForIdAction } from '@/store/users/action';
import { getWebsitesAction } from '@/store/websites/action';
import { useLDClient } from 'launchdarkly-react-client-sdk';
import React, { ReactNode, useRef, useEffect } from 'react';
import { isUserflowEnabled } from '@/utils/userflow/enabled';
import useResizeWindowSize from '@/hooks/useResizeWindowSize';
import { getSecretByKeyAction } from '@/store/secrets/action';
import { isChurnZeroEnabled } from '@/utils/churnzero/enabled';
import Snackbar from '@/components/ui/application/snackbar/Index';
import { useVisibilityChange } from '@/hooks/useVisibilityChange';
import { getServicePlanAction } from '@/store/service-plan/action';
import Navigation from '@/components/ui/application/nav/Navigation';
import { getTranslationsAction } from '@/store/translations/action';
import { useChurnZeroPageViews } from '@/hooks/useChurnZeroPageViews';
import { initializeChurnZeroAction } from '@/store/churn-zero/action';
import { getAuthUserAction, signOutAction } from '@/store/auth/action';
import { getSiteNotificationsAction } from '@/store/notifications/action';
import { useElectBrowserTabLeader } from '@/hooks/useElectBrowserTabLeader';
import { Main } from '@/components/layouts/styles/AuthenticatedLayout.style';
import { getLocalStorageItem, setLocalStorageItem } from '@/utils/localStorage';
import { getFeaturePermissionsAction } from '@/store/feature-permissions/action';
import { getDataSyncStatusIntervalAction } from '@/store/feeds/data-sync-action';
import { broadcastMessage, useBroadcastChannel } from '@/hooks/useBroadcastChannel';
import { getSearchConfigurationsAction } from '@/store/search-configurations/action';
import SecuredRoleBasedAccess from '@/components/ui/HOC/secured-role-based-access/Index';
import SpotlightNavigation from '@/components/ui/application/spotlight-navigation/Index';
import { setLaunchDarklyReadyStateAction, setScreenDimensionsAction } from '@/store/app-config/action';
import { RootState, useAppDispatch, useAppSelector, useSelectedWebsite, useTranslation, useUser } from '@/store';
import { initializeUserFlowAction, setUserFlowGroupAction, trackUserflowEventAction } from '@/store/user-flow/action';

const AuthenticatedLayout: React.FC<
    {
        children: ReactNode;
        hideNavShellLayout?: boolean;
    }
> = (
    {
        children,
        hideNavShellLayout = false
    }
) => {
        const appDispatch = useAppDispatch();
        const featureComponentRef = useRef<HTMLDivElement>(null);
        const { windowSize } = useResizeWindowSize();
        const ldClient = useLDClient();
        const selectedWebsite = useSelectedWebsite();
        const { websites } = useAppSelector((state: RootState) => state.websitesState);
        const chargebeeCompanyId = useAppSelector((state: RootState) => state.secretsState.values[SecretKey.SERVICE_PLANS_CHARGEBEE_COMPANY_ID]);
        const { fullTranslationsReady } = useTranslation();
        const router = useRouter();
        const currentUser = useUser();

        useChurnZeroPageViews();

        useVisibilityChange();
        useElectBrowserTabLeader();

        useBroadcastChannel(
            [
                'CHANGE_WEBSITE',
                'UPDATE_FEATURE_PERMISSION',
                'UPDATE_SEARCH_CONFIGURATIONS',
                'CLEAR_APP_CACHE',
                'SUCCESSFUL_SIGNIN',
                'SUCCESSFUL_SIGNOUT',
                'SUCCESSFUL_SESSION_REFRESH',
                'FAILED_SESSION_REFRESH',
                'ATTEMPTED_UNAUTHORIZED_ACCESS'
            ], (name) => {
                if (router.pathname.includes('search-preview') && name === 'CHANGE_WEBSITE') return;
                appDispatch(trackUserflowEventAction('received_broadcast_channel_message', { 'broadcast_channel_name': name }, true));
                // Session refresh only rotates cookies, which this tab already shares with the refreshing tab.
                // Re-read the rotated front-token into the store instead of reloading the page.
                if (name === 'SUCCESSFUL_SESSION_REFRESH') {
                    appDispatch(getAuthUserAction());
                    return;
                }
                if (name === 'UPDATE_FEATURE_PERMISSION') {
                    appDispatch(getFeaturePermissionsAction());
                    return;
                }
                if (name === 'UPDATE_SEARCH_CONFIGURATIONS') {
                    appDispatch(getSearchConfigurationsAction());
                    return;
                }
                delay(() => window.location.reload(), 1500);
            });

        useEventBus(['AUTH_SESSION_REFRESH_SUCCESS_EVENT'], async () => {
            await appDispatch(getUserForIdAction());
            broadcastMessage('SUCCESSFUL_SESSION_REFRESH');
        });

        useEventBus(['AUTH_SESSION_REFRESH_FAILURE_EVENT'], async () => {
            await appDispatch(signOutAction());
            broadcastMessage('FAILED_SESSION_REFRESH');
            window.location.reload();
        });

        useEventBus(['AUTH_FORBIDDEN_EVENT'], async () => {
            await appDispatch(signOutAction());
            broadcastMessage('ATTEMPTED_UNAUTHORIZED_ACCESS');
            window.location.href = '/signin';
        });

        useEffect(() => {
            if (windowSize && featureComponentRef.current) {
                const { width: layoutWidth, height: layoutHeight } = windowSize;
                const { offsetWidth, offsetHeight } = featureComponentRef.current;
                appDispatch(setScreenDimensionsAction([layoutWidth, layoutHeight, offsetWidth, offsetHeight]));
            }
        }, [windowSize, appDispatch]);

        useEffect(() => {
            const identifyUserAndFetchFlags = async () => {
                if (ldClient && selectedWebsite.siteId && getLocalStorageItem('LdClient_IsSet') === false) {
                    try {
                        await ldClient.identify({ key: selectedWebsite.siteId, name: selectedWebsite.name });
                        await ldClient.waitUntilReady();
                        //TODO: Check if LdClient_IsSet is still required or can be replaced with only isLaunchDarklyReady check
                        setLocalStorageItem('LdClient_IsSet', true);
                        appDispatch(setLaunchDarklyReadyStateAction(true));
                    }
                    catch (error) {
                        appDispatch(setLaunchDarklyReadyStateAction(false));
                    }
                }
            };
            identifyUserAndFetchFlags();
        }, [appDispatch, ldClient, selectedWebsite]);

        useEffect(() => {
            if (websites?.length > 0) return;
            const fetchData = async () => {
                const websiteId = isUrlExist('search-preview') ? getParamFromURL('siteId') : getCookie('siteId');
                //when cookie is not present then to show notification for default site selected
                if (!websiteId) setLocalStorageItem('WebsiteSelection_IsNotified', false);
                setLocalStorageItem('LdClient_IsSet', false); //for newly fetched & selected website ld client should be resetted.
                if (!currentUser) await appDispatch(getUserForIdAction());
                await appDispatch(getWebsitesAction(websiteId, { enabled: 'true' }));
                await Promise.all([
                    appDispatch(getFeedsAction()),
                    appDispatch(getFeaturePermissionsAction()),
                    appDispatch(getSearchConfigurationsAction()),
                    appDispatch(getFieldsAction()),
                    appDispatch(getServicePlanAction()),
                    appDispatch(getSecretByKeyAction(SecretKey.SERVICE_PLANS_CHARGEBEE_COMPANY_ID)),
                    appDispatch(getSecretByKeyAction(SecretKey.WEBSITE_SECRET_KEY)),
                    appDispatch(getSiteNotificationsAction()),
                ]);

                if (isUserflowEnabled()) {
                    appDispatch(initializeUserFlowAction('PAGE_REFRESH'));
                    appDispatch(setUserFlowGroupAction());
                }

                appDispatch(getDataSyncStatusIntervalAction(false));
            };
            fetchData();
            // eslint-disable-next-line react-hooks/exhaustive-deps
        }, [appDispatch, websites]);

        useEffect(() => {
            if (!isChurnZeroEnabled()) return;
            if (!selectedWebsite?.siteId || !currentUser?.email || !chargebeeCompanyId) return;
            // Ensure ChurnZero init is attempted once user/site context is ready,
            // even when websites are already present and the fetch effect is skipped.
            appDispatch(initializeChurnZeroAction('PAGE_REFRESH'));
        }, [appDispatch, selectedWebsite?.siteId, currentUser?.email, chargebeeCompanyId]);

        useEffect(() => {
            if (fullTranslationsReady) return;
            appDispatch(getTranslationsAction());
        }, [appDispatch, fullTranslationsReady]);

        return (
            <>
                <SecuredRoleBasedAccess orgRoles={[UserRole.ROLE_SUPERUSER, UserRole.ROLE_DEVELOPER]}>
                    <SpotlightNavigation />
                </SecuredRoleBasedAccess>
                <Snackbar />
                {!hideNavShellLayout
                    ? <Box>
                        <Navigation />
                        <Main
                            component="main"
                            ref={featureComponentRef}
                        >
                            {children}
                        </Main>
                    </Box>
                    : children
                }
            </>
        );
    };

export default AuthenticatedLayout;
