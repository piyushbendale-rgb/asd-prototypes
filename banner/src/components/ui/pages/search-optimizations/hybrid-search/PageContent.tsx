import React, { useEffect } from 'react';
import { isEmpty } from '@/utils/object';
import { UserRole } from '@/enums/user-roles';
import FeaturePermissionName from '@/enums/feature-permission-name';
import MarketingPage from '@/components/ui/common/marketing-page/Index';
import SearchConfigurationName from '@/enums/search-configuration-name';
import PageContentLayout from '@/components/ui/common/page-content-layout/Index';
import SecuredRoleBasedAccess from '@/components/ui/HOC/secured-role-based-access/Index';
import PageSkeleton, { skeletonType } from '@/components/ui/common/loader/page-skeleton/Index';
import EnableDisabledHybridSearch from '@/components/ui/pages/search-optimizations/hybrid-search/EnableDisabledHybridSearch';
import { PageContainer, MarketingContainer } from '@/components/ui/pages/search-optimizations/hybrid-search/styles/PageContent.style';
import { useAppDispatch, useAppSelector, RootState, useTranslation, useSelectedWebsite, useFeaturePermissions, useSearchConfigurations } from '@/store';
import { getHVMFieldConfigurationsAction, toggleIsLoadingAction as HVMFieldConfigurationsToggleIsLoadingAction } from '@/store/hvm-field-configurations/action';

const PageContent = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const selectedWebsite = useSelectedWebsite();
    const { isLoading: isFeaturePermissionsLoading, featurePermissions } = useFeaturePermissions();
    const { isLoading: isSearchConfigurationsLoading, searchConfigurations } = useSearchConfigurations();
    const { isLoading: isHVMFieldConfigurationsLoading } = useAppSelector((state: RootState) => state.HVMFieldConfigurationsState);

    useEffect(() => {
        if (selectedWebsite.siteId && !isFeaturePermissionsLoading) {
            if (featurePermissions[FeaturePermissionName.HYBRID_SEARCH_ENABLED]) {
                appDispatch(getHVMFieldConfigurationsAction());
            } else {
                appDispatch(HVMFieldConfigurationsToggleIsLoadingAction(false));
            }
        }
    }, [appDispatch, selectedWebsite, featurePermissions, isFeaturePermissionsLoading]);

    return (
        <PageContentLayout>
            <PageSkeleton loading={
                isEmpty(featurePermissions)
                || isHVMFieldConfigurationsLoading
                || isSearchConfigurationsLoading
                || isFeaturePermissionsLoading
            }
                type={skeletonType.MARKETING_PAGE_SKELETON}>
                {featurePermissions[FeaturePermissionName.HYBRID_SEARCH_ENABLED] !== true
                    && <MarketingContainer>
                        <MarketingPage
                            headerTitle={translations.hybridSearch!.marketingPageHeaderTitle}
                            headerIcon={'SparkleSecondaryMain'}
                            title={translations.hybridSearch!.marketingBannerTitle}
                            subtitle={translations.hybridSearch!.marketingPageSubTitle}
                            CntCustomerSuccessText={translations.hybridSearch!.contactCustomerSuccessText}
                            CustomerSuccessEmailID={translations.hybridSearch!.contactCustomerSuccessEmailID}
                        >
                        </MarketingPage>
                    </MarketingContainer>
                }
                {featurePermissions[FeaturePermissionName.HYBRID_SEARCH_ENABLED] === true
                    && <SecuredRoleBasedAccess
                        orgRoles={[UserRole.ROLE_SUPERUSER, UserRole.ROLE_DEVELOPER]}
                        fallback={<MarketingContainer>
                            {
                                <EnableDisabledHybridSearch
                                    isEnabled={
                                        Number(searchConfigurations?.[SearchConfigurationName.HYBRID_SEARCH_ENABLED]?.value)
                                            ? true
                                            : false
                                    }
                                />
                            }
                        </MarketingContainer>
                        }
                    >
                        <PageContainer>
                            <MarketingContainer>
                                <EnableDisabledHybridSearch
                                    isEnabled={
                                        Number(searchConfigurations?.[SearchConfigurationName.HYBRID_SEARCH_ENABLED]?.value)
                                            ? true
                                            : false
                                    }
                                />
                            </MarketingContainer>
                        </PageContainer>
                    </SecuredRoleBasedAccess>
                }
            </PageSkeleton>
        </PageContentLayout>
    );
};

export default PageContent;
