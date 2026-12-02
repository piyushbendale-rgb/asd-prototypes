import React, { useEffect } from 'react';
import { isEmpty } from '@/utils/object';
import { UserRole } from '@/enums/user-roles';
import useUrlQueryUpdate from '@/hooks/useUrlQueryUpdate';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import FeaturePermissionName from '@/enums/feature-permission-name';
import Tab from '@/components/ui/common/elements/navigation/Tabs/Tab';
import MarketingPage from '@/components/ui/common/marketing-page/Index';
import SearchConfigurationName from '@/enums/search-configuration-name';
import Tabs from '@/components/ui/common/elements/navigation/Tabs/Index';
import TabPanel from '@/components/ui/common/elements/navigation/Tabs/TabPanel';
import PageContentLayout from '@/components/ui/common/page-content-layout/Index';
import { getRecommendationsAction } from '@/store/site-recommendation-profiles/action';
import SecuredRoleBasedAccess from '@/components/ui/HOC/secured-role-based-access/Index';
import PageSkeleton, { skeletonType } from '@/components/ui/common/loader/page-skeleton/Index';
import SessionLimitForm from '@/components/ui/pages/search-optimizations/conversational-search/SessionLimitForm';
import ConfigurationsForm from '@/components/ui/pages/search-optimizations/conversational-search/ConfigurationsForm';
import AttributeMappingsForm from '@/components/ui/pages/search-optimizations/conversational-search/AttributeMappingsForm';
import CustomInstructionsForm from '@/components/ui/pages/search-optimizations/conversational-search/CustomInstructionsForm';
import EnableDisabledConversationalSearch from '@/components/ui/pages/search-optimizations/conversational-search/EnableDisabledConversationalSearch';
import { useAppDispatch, useAppSelector, RootState, useTranslation, useSelectedWebsite, useFeaturePermissions, useSearchConfigurations } from '@/store';
import { PageContainer, MarketingContainer, TabWithIcon } from '@/components/ui/pages/search-optimizations/conversational-search/styles/PageContent.style';
import { getHVMFieldConfigurationsAction, toggleIsLoadingAction as HVMFieldConfigurationsToggleIsLoadingAction } from '@/store/hvm-field-configurations/action';
import { setConversationalSearchActiveTabIndexAction, getConversationalSearchAction, getSessionUsageLimitAction, setFormAction, toggleIsLoadingAction, toggleSessionUsageLimitIsLoadingAction } from '@/store/conversational-search/action';

const PageContent = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const selectedWebsite = useSelectedWebsite();
    const { featurePermissions } = useFeaturePermissions();
    const { isLoading: isSearchConfigurationsLoading, searchConfigurations } = useSearchConfigurations();
    const { isLoading: isHVMFieldConfigurationsLoading } = useAppSelector((state: RootState) => state.HVMFieldConfigurationsState);
    const { isLoading: isConversationalSearchLoading, isSessionUsageLimitLoading, conversationalSearchActiveTabIndex, formState } = useAppSelector((state: RootState) => state.conversationalSearchState);

    useUrlQueryUpdate();

    const askPermission = () => {
        return new Promise<boolean>((resolve) => {
            if (conversationalSearchActiveTabIndex === 0)
                appDispatch(setFormAction({ type: 'TAB_NAVIGATE_OPEN_DISCARD_DIALOG', discardDialogConfirmationResolver: resolve }));
            else if (conversationalSearchActiveTabIndex === 1)
                appDispatch(setFormAction({ type: 'TAB_NAVIGATE_OPEN_DISCARD_DIALOG', discardDialogConfirmationResolver: resolve }));
            else if (conversationalSearchActiveTabIndex === 2)
                appDispatch(setFormAction({ type: 'TAB_NAVIGATE_OPEN_DISCARD_DIALOG', discardDialogConfirmationResolver: resolve }));
            else if (conversationalSearchActiveTabIndex === 3)
                appDispatch(setFormAction({ type: 'TAB_NAVIGATE_OPEN_DISCARD_DIALOG', discardDialogConfirmationResolver: resolve }));
            else if (conversationalSearchActiveTabIndex === 4)
                appDispatch(setFormAction({ type: 'TAB_NAVIGATE_OPEN_DISCARD_DIALOG', discardDialogConfirmationResolver: resolve }));
        });
    };

    useEffect(() => {
        if (selectedWebsite.siteId) {
            if (featurePermissions[FeaturePermissionName.PERSONALIZATION_GENERATOR]
                && featurePermissions[FeaturePermissionName.PERSONALIZED_RECOMMENDATIONS]) {
                appDispatch(getRecommendationsAction());
            }
            if (featurePermissions[FeaturePermissionName.CONVERSATIONAL_SEARCH_ENABLED]) {
                appDispatch(getConversationalSearchAction());
                appDispatch(getHVMFieldConfigurationsAction());
                appDispatch(getSessionUsageLimitAction());
                appDispatch(setConversationalSearchActiveTabIndexAction());
            } else {
                appDispatch(toggleIsLoadingAction(false));
                appDispatch(HVMFieldConfigurationsToggleIsLoadingAction(false));
                appDispatch(toggleSessionUsageLimitIsLoadingAction(false));
            }
        }
    }, [appDispatch, selectedWebsite, featurePermissions]);

    const handleChange = async (_event: React.SyntheticEvent, newValue: number) => {
        if (formState.edited) {
            const canSwitch = await askPermission();
            if (!canSwitch) return;
        }
        appDispatch(setConversationalSearchActiveTabIndexAction(newValue));
    };

    return (
        <PageContentLayout>
            <PageSkeleton loading={
                isEmpty(featurePermissions)
                || isConversationalSearchLoading
                || isSearchConfigurationsLoading
                || isHVMFieldConfigurationsLoading
                || isSessionUsageLimitLoading
            }
                type={skeletonType.TAB_FORM_VIEW_SKELETON}>
                {featurePermissions[FeaturePermissionName.CONVERSATIONAL_SEARCH_ENABLED] !== true
                    && <MarketingContainer>
                        <MarketingPage
                            headerTitle={translations.conversationalSearch!.marketingPageHeaderTitle}
                            headerIcon={'QuestionAnswerOutlined'}
                            title={translations.conversationalSearch!.marketingBannerTitle}
                            subtitle={translations.conversationalSearch!.marketingPageSubTitle}
                            CntCustomerSuccessText={translations.conversationalSearch!.contactCustomerSuccessText}
                            CustomerSuccessEmailID={translations.conversationalSearch!.contactCustomerSuccessEmailID}
                        >
                        </MarketingPage>
                    </MarketingContainer>
                }
                {featurePermissions[FeaturePermissionName.CONVERSATIONAL_SEARCH_ENABLED] === true
                    && <SecuredRoleBasedAccess
                        orgRoles={[UserRole.ROLE_SUPERUSER, UserRole.ROLE_DEVELOPER]}
                        fallback={<MarketingContainer>
                            {
                                <EnableDisabledConversationalSearch
                                    isEnabled={
                                        Number(searchConfigurations?.[SearchConfigurationName.CONVERSATIONAL_SEARCH_ENABLED]?.value)
                                            ? true
                                            : false
                                    }
                                />
                            }
                        </MarketingContainer>
                        }
                    >
                        <PageContainer>
                            <Box>
                                <Tabs value={conversationalSearchActiveTabIndex} onChange={handleChange} aria-label="conversational tabs">
                                    <Tab data-automationtestid='tab-menu-1' label={translations.conversationalSearch!.overviewConversationalSearchTabLabel} />
                                    <TabWithIcon
                                        data-automationtestid='tab-menu-2'
                                        label={translations.conversationalSearch!.configurationsConversationalSearchTabLabel}
                                        icon={<Icons.LockOutlined />}
                                        iconPosition='end'
                                    />
                                    <TabWithIcon
                                        data-automationtestid='tab-menu-3'
                                        label={translations.conversationalSearch!.attributeMappingsTabLabel}
                                        icon={<Icons.LockOutlined />}
                                        iconPosition='end'
                                    />
                                    <TabWithIcon
                                        data-automationtestid='tab-menu-4'
                                        label={translations.conversationalSearch!.customInstructionsConversationalSearchTabLabel}
                                        icon={<Icons.LockOutlined />}
                                        iconPosition='end'
                                    />
                                    <TabWithIcon
                                        data-automationtestid='tab-menu-5'
                                        label={translations.conversationalSearch!.sessionLimitConversationalSearchTabLabel}
                                        icon={<Icons.LockOutlined />}
                                        iconPosition='end'
                                    />
                                </Tabs>
                            </Box>
                            <TabPanel value={conversationalSearchActiveTabIndex} index={0}>
                                <MarketingContainer>
                                    <EnableDisabledConversationalSearch
                                        isEnabled={
                                            Number(searchConfigurations?.[SearchConfigurationName.CONVERSATIONAL_SEARCH_ENABLED]?.value)
                                                ? true
                                                : false
                                        }
                                    />
                                </MarketingContainer>
                            </TabPanel>
                            <TabPanel value={conversationalSearchActiveTabIndex} index={1}>
                                <ConfigurationsForm />
                            </TabPanel>
                            <TabPanel value={conversationalSearchActiveTabIndex} index={2}>
                                <AttributeMappingsForm />
                            </TabPanel>
                            <TabPanel value={conversationalSearchActiveTabIndex} index={3}>
                                <CustomInstructionsForm />
                            </TabPanel>
                            <TabPanel value={conversationalSearchActiveTabIndex} index={4}>
                                <SessionLimitForm />
                            </TabPanel>
                        </PageContainer>
                    </SecuredRoleBasedAccess>
                }
            </PageSkeleton>
        </PageContentLayout>
    );
};

export default PageContent;
