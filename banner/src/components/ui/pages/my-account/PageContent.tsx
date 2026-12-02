import React, { useEffect } from 'react';
import AccountDetails from './AccountDetails';
import { setFormAction } from '@/store/users/action';
import useUrlQueryUpdate from '@/hooks/useUrlQueryUpdate';
import Box from '@/components/ui/common/elements/layout/Box';
import Tab from '@/components/ui/common/elements/navigation/Tabs/Tab';
import Tabs from '@/components/ui/common/elements/navigation/Tabs/Index';
import TabPanel from '@/components/ui/common/elements/navigation/Tabs/TabPanel';
import PageContentLayout from '@/components/ui/common/page-content-layout/Index';
import UserProfileContent from '@/components/ui/pages/my-account/UserProfileContent';
import { Container } from '@/components/ui/pages/my-account/styles/PageContent.style';
import PageSkeleton, { skeletonType } from '@/components/ui/common/loader/page-skeleton/Index';
import MultiFactorAuthentication from '@/components/ui/pages/my-account/MultiFactorAuthentication';
import NotificationSettingsContent from '@/components/ui/pages/my-account/NotificationSettingsContent';
import { RootState, useAppSelector, useTranslation, useAppDispatch, useSelectedWebsite } from '@/store';
import { setMyAccountActiveTabIndexAction, getMyAccountUserAction } from '@/store/users/my-account-user-action';

const PageContent = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const { isLoading, myAccountActiveTabIndex, formState: { edited: fieldFormEdited } } = useAppSelector((state: RootState) => state.usersState);
    const { isLoading: isServicePlanloading } = useAppSelector((state: RootState) => state.servicePlanState);
    const { isLoading: isSiteLoading } = useAppSelector((state: RootState) => state.websitesState);
    const selectedWebsite = useSelectedWebsite();

    useUrlQueryUpdate();

    const askPermission = () => {
        return new Promise<boolean>((resolve) => {
            appDispatch(setFormAction({ type: 'TAB_NAVIGATE_OPEN_DISCARD_DIALOG', discardDialogConfirmationResolver: resolve }));
        });
    };

    useEffect(() => {
        if (selectedWebsite.siteId) {
            appDispatch(getMyAccountUserAction());
            appDispatch(setMyAccountActiveTabIndexAction());
        }
    }, [appDispatch, selectedWebsite]);

    const handleChange = async (_event: React.SyntheticEvent, newValue: number) => {
        if (fieldFormEdited) {
            const canSwitch = await askPermission();
            if (!canSwitch) return;
        }
        appDispatch(setMyAccountActiveTabIndexAction(newValue));
        appDispatch(setFormAction({ type: 'FORM_RESETED' }));
    };


    return (
        <PageContentLayout>
            <PageSkeleton
                loading={isLoading || isSiteLoading || isServicePlanloading}
                type={skeletonType.TABLE_WITH_SEARCH_SKELETON}
            >
                <AccountDetails />
                <Container>
                    <Box>
                        <Tabs value={myAccountActiveTabIndex} onChange={handleChange}>
                            <Tab label={translations.myAccount!.userProfileTabLabel} />
                            <Tab label={translations.myAccount!.notificationSettingsTabLabel} />
                            <Tab label={translations.myAccount!.multiFactorAuthenticationTabLabel} />
                        </Tabs>
                    </Box>
                    <TabPanel value={myAccountActiveTabIndex} index={0}>
                        <UserProfileContent />
                    </TabPanel>
                    <TabPanel value={myAccountActiveTabIndex} index={1}>
                        <NotificationSettingsContent />
                    </TabPanel>
                    <TabPanel value={myAccountActiveTabIndex} index={2}>
                        <MultiFactorAuthentication />
                    </TabPanel>
                </Container>
            </PageSkeleton>
        </PageContentLayout>
    );
};

export default PageContent;
