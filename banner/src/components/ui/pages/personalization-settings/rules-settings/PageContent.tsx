import delay from 'lodash/delay';
import { UserRole } from '@/enums/user-roles';
import React, { useEffect, useState } from 'react';
import { deleteWindowItem } from '@/store/windowStore';
import Icons from '@/components/ui/common/elements/Icons';
import useUrlQueryUpdate from '@/hooks/useUrlQueryUpdate';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import FeaturePermissionName from '@/enums/feature-permission-name';
import AdminButton from '@/components/ui/common/admin-button/Index';
import Tab from '@/components/ui/common/elements/navigation/Tabs/Tab';
import MarketingPage from '@/components/ui/common/marketing-page/Index';
import TabPanel from '@/components/ui/common/elements/navigation/Tabs/TabPanel';
import PageContentLayout from '@/components/ui/common/page-content-layout/Index';
import SecuredRoleBasedAccess from '@/components/ui/HOC/secured-role-based-access/Index';
import { getBoostRulesAction } from '@/store/personalization-settings-boost-rules/action';
import { getBrandRulesAction } from '@/store/personalization-settings-brand-rules/action';
import PageSkeleton, { skeletonType } from '@/components/ui/common/loader/page-skeleton/Index';
import { getCategoryRulesAction } from '@/store/personalization-settings-category-rules/action';
import CircularProgress from '@/components/ui/common/elements/feedback/Progress/CircularProgress';
import { getExcludedRulesAction } from '@/store/personalization-settings-global-exclusions/action';
import { getCategorySettingsAction } from '@/store/personalization-settings-category-settings/action';
import { getGeneratorSettingsAction } from '@/store/personalization-settings-generator-settings/action';
import { toggleIsLoadingAction, setActiveTabIndexAction } from '@/store/personalization-settings/action';
import { getContextualGroupsAction } from '@/store/personalization-settings-contextual-groupings/action';
import { getSimilarProductRulesAction } from '@/store/personalization-settings-similar-product-rules/action';
import StartUpdateButton from '@/components/ui/pages/personalization-settings/rules-settings/StartUpdateButton';
import { getCrossSellProductRulesAction } from '@/store/personalization-settings-cross-sell-product-rules/action';
import GlobalRulesContent from '@/components/ui/pages/personalization-settings/rules-settings/GlobalRules/Content';
import { getTotalProductsAction, getProductListAction, } from '@/store/personalization-settings-product-list/action';
import SystemStatusContent from '@/components/ui/pages/personalization-settings/rules-settings/SystemStatus/Content';
import CrossSellRulesContent from '@/components/ui/pages/personalization-settings/rules-settings/CrossSellRules/Content';
import SimilarRulesPageContent from '@/components/ui/pages/personalization-settings/rules-settings/SimilarRules/PageContent';
import { useTranslation, useSelectedWebsite, useAppDispatch, useAppSelector, RootState, useFeaturePermissions } from '@/store';
import CategorySettingsPageContent from '@/components/ui/pages/personalization-settings/rules-settings/CategorySettings/PageContent';
import GeneratorSettingsPageContent from '@/components/ui/pages/personalization-settings/rules-settings/GeneratorSettings/PageContent';
import { MarketingContainer, StatusContainer, StatusLabel, TabContent, TabHeader, Tabs } from '@/components/ui/pages/personalization-settings/rules-settings/styles/PageContent.style';
import { getSystemStatusAction, cancelStatusUpdateAction, getPersonalizationSettingsBrandsAction, pollSystemStatusAction, getPersonalizationCategoriesAction, getOverallStatsAction, getExclusionStatsAction, stopSystemStatusPolling, getPullSalesStatusAction, pollPullSalesFromPlatformAction, stopPullSalesPolling } from '@/store/boost-admin/action';

const PageContent: React.FC<{}> = () => {
    const { translations } = useTranslation();
    const selectedWebsite = useSelectedWebsite();
    const appDispatch = useAppDispatch();
    const { featurePermissions } = useFeaturePermissions();
    const { isLoading: isFeaturePermissionLoading } = useAppSelector((state: RootState) => state.featurePermissionsState);
    const { isLoading, activeTabIndex } = useAppSelector((state: RootState) => state.personalizationRulesSettingsState);
    const { orgLevelRoles } = useAppSelector((state: RootState) => state.usersState);
    const { generatorStatusValues, status: { systemStatus } } = useAppSelector((state: RootState) => state.boostAdminState);
    const [showHighlighted, setShowHighlighted] = useState(false);
    useUrlQueryUpdate();

    const isUpdateEnabled = [
        undefined,
        generatorStatusValues.COMPLETED,
        generatorStatusValues.UNKNOWN,
        generatorStatusValues.CANCELLED_BY_USER,
        generatorStatusValues.UPDATES_PAUSED
    ].includes(systemStatus?.status) || systemStatus?.status.includes('Failed');

    useEffect(() => {
        const initialize = async () => {
            // System Status Actions
            await Promise.all([
                appDispatch(getPersonalizationCategoriesAction()),
                appDispatch(getTotalProductsAction())
            ]);
            await Promise.all([
                appDispatch(getSystemStatusAction()),
                appDispatch(getOverallStatsAction()),
                appDispatch(getExclusionStatsAction()),
                appDispatch(getPersonalizationSettingsBrandsAction()),
                appDispatch(getPullSalesStatusAction())
            ]);
            // TODO: This section initializes all the necessary data for the personalization settings page 
            // and will get removed once each category moved to its OWN UI section
            await Promise.all([
                appDispatch(getBoostRulesAction()),
                appDispatch(getBrandRulesAction()),
                appDispatch(getCategoryRulesAction()),
                appDispatch(getCategorySettingsAction()),
                appDispatch(getContextualGroupsAction()),
                appDispatch(getCrossSellProductRulesAction()),
                appDispatch(getGeneratorSettingsAction()),
                appDispatch(getExcludedRulesAction()),
                appDispatch(getSimilarProductRulesAction()),
            ]);
            appDispatch(toggleIsLoadingAction(false));
            appDispatch(pollSystemStatusAction());
            appDispatch(pollPullSalesFromPlatformAction());
            // On call default product list
            appDispatch(getProductListAction(''));
            appDispatch(setActiveTabIndexAction());
        };
        if (selectedWebsite.siteId && !isFeaturePermissionLoading) {
            if (featurePermissions[FeaturePermissionName.PERSONALIZATION_GENERATOR]) {
                initialize();
            } else {
                appDispatch(toggleIsLoadingAction(false));
            }
        }
    }, [appDispatch, selectedWebsite, isFeaturePermissionLoading, featurePermissions]);

    useEffect(() => {
        return () => {
            stopSystemStatusPolling();
            stopPullSalesPolling();
            deleteWindowItem('personalizationProductLookupResults');
            deleteWindowItem('personalizationProductSearch');
            deleteWindowItem('personalizationSimilarRuleBuckets');
            deleteWindowItem('personalizationCrossSellRuleBuckets');
            deleteWindowItem('personalizationExcludedStatRows');
            deleteWindowItem('personalizationInactiveStatRows');
        };
    }, []);

    const handleCancelUpdate = () => {
        appDispatch(cancelStatusUpdateAction());
    };

    const handleTabChange = (newValue: number) => {
        appDispatch(setActiveTabIndexAction(newValue));
        if (newValue === 0) {
            setShowHighlighted(true);
            delay(() => {
                setShowHighlighted(false);
            }, 2000);
        }
    };

    const tabDefinition = [
        {
            title: translations.personalizationSettings!.tabTitleSystemStatus,
            component: <SystemStatusContent showHighlighted={showHighlighted} />
        },
        {
            title: translations.personalizationSettings!.tabTitleGlobalRules,
            component: <GlobalRulesContent />
        },
        {
            title: translations.personalizationSettings!.tabTitleSimilarRules,
            component: <SimilarRulesPageContent />
        },
        {
            title: translations.personalizationSettings!.tabTitleCrossSellRules,
            component: <CrossSellRulesContent />
        },
        {
            title: translations.personalizationSettings!.tabTitleCategorySettings,
            component: <CategorySettingsPageContent />
        },
        {
            title: translations.personalizationSettings!.tabTitleGeneratorSettings,
            component: <GeneratorSettingsPageContent />,
            isSuperUserOnly: true
        }
    ];

    const isPageLoading = isLoading || isFeaturePermissionLoading;

    return (
        <>
            <PageContentLayout>
                <PageSkeleton type={skeletonType.ADMIN_TABLE_SKELETON} loading={isPageLoading}>
                    {!featurePermissions[FeaturePermissionName.PERSONALIZATION_GENERATOR]
                        ? <MarketingContainer>
                            <MarketingPage
                                headerTitle={translations.personalizationSettings!.marketingPageHeaderTitle}
                                headerIcon='RuleOutlined'
                                title={translations.personalizationSettings!.marketingPageTitle}
                                subtitle={translations.personalizationSettings!.marketingPageSubTitle}
                                CntCustomerSuccessText={translations.personalizationSettings!.ContactCustomerSuccessText}
                                CustomerSuccessEmailID="success@athoscommerce.com"
                            />
                        </MarketingContainer>
                        :
                        <>
                            <TabHeader>
                                <Tabs
                                    value={activeTabIndex}
                                    onChange={(_event, newValue) => handleTabChange(newValue)}
                                    aria-label="marketing automation tabs"
                                >
                                    {tabDefinition.map((tab, index) => (
                                        tab.isSuperUserOnly
                                            // TODO: Replace with HOC here to check
                                            ? ([UserRole.ROLE_SUPERUSER, UserRole.ROLE_DEVELOPER].some((role) => orgLevelRoles?.includes(role))
                                                && <Tab
                                                    value={index}
                                                    data-automationtestid={tab.title}
                                                    label={tab.title}
                                                    icon={tab.title === translations.personalizationSettings!.tabTitleGeneratorSettings
                                                        ? <LockOutlinedIcon fontSize="small" /> : undefined}
                                                    iconPosition="start"
                                                />)
                                            : <Tab
                                                key={tab.title}
                                                value={index}
                                                data-automationtestid={tab.title}
                                                label={tab.title}
                                                icon={tab.title === translations.personalizationSettings!.tabTitleGeneratorSettings
                                                    ? <LockOutlinedIcon fontSize="small" /> : undefined}
                                                iconPosition="start"
                                            />
                                    ))}
                                </Tabs>
                                <StatusContainer>
                                    {
                                        !isUpdateEnabled &&
                                        <>
                                            <CircularProgress size="15px" color="inherit" />
                                            <StatusLabel onClick={() => handleTabChange(0)}>
                                                {translations.personalizationSettings!['currentStatus_' + systemStatus?.status]}
                                            </StatusLabel>
                                        </>
                                    }
                                    {isUpdateEnabled
                                        ? <StartUpdateButton />
                                        : <AdminButton
                                            variant='outlined'
                                            color='error'
                                            endIcon={<Icons.CancelOutlined />}
                                            disabled={systemStatus?.status === generatorStatusValues.QUEUED_FOR_CANCELLATION}
                                            onClick={handleCancelUpdate}
                                        >
                                            {translations.personalizationSettings!.cancelUpdateButtonLabel}
                                        </AdminButton>
                                    }
                                </StatusContainer>
                            </TabHeader>
                            <TabContent>
                                {tabDefinition.map((tab, index) => (
                                    tab.isSuperUserOnly
                                        ? <SecuredRoleBasedAccess
                                            orgRoles={[UserRole.ROLE_SUPERUSER, UserRole.ROLE_DEVELOPER]}
                                            key={tab.title}
                                        >
                                            <TabPanel key={'content-' + tab.title} value={activeTabIndex} index={index}>
                                                {tab.component}
                                            </TabPanel>
                                        </SecuredRoleBasedAccess>
                                        : <TabPanel key={'content-' + tab.title} value={activeTabIndex} index={index}>
                                            {tab.component}
                                        </TabPanel>
                                ))}
                            </TabContent>
                        </>
                    }
                </PageSkeleton>
            </PageContentLayout>
        </>
    );
};

export default PageContent;
