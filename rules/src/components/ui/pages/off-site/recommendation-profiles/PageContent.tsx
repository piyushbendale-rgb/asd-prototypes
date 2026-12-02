import React, { useEffect } from 'react';
import Icons from '@/components/ui/common/elements/Icons';
import useUrlQueryUpdate from '@/hooks/useUrlQueryUpdate';
import useUrlParamHandler from '@/hooks/useUrlParamHandler';
import FeaturePermissionName from '@/enums/feature-permission-name';
import Tabs from '@/components/ui/common/elements/navigation/Tabs/Index';
import { getProvidersAction } from '@/store/external-authorizations/action';
import TabPanel from '@/components/ui/common/elements/navigation/Tabs/TabPanel';
import PageContentLayout from '@/components/ui/common/page-content-layout/Index';
import PageSkeleton, { skeletonType } from '@/components/ui/common/loader/page-skeleton/Index';
import { getMarketingProvidersAction, setActiveTabIndexAction } from '@/store/personalized-segments/action';
import { getPersonalizationCategoriesAction, getPersonalizationSettingsBrandsAction } from '@/store/boost-admin/action';
import { useTranslation, useSelectedWebsite, useAppDispatch, RootState, useAppSelector, useFeaturePermissions } from '@/store';
import PersonalizedSegmentsTabContent from '@/components/ui/pages/off-site/recommendation-profiles/personalized-segments/Content';
import { TabHeader, TabContent, TabWithIcon } from '@/components/ui/pages/off-site/recommendation-profiles/styles/PageContent.style';
import MessagingRecommendationTabContent from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/Content';
import { getMarketingAutomationProvidersAction, getProductCardTagsAction, getRecommendationsAction, getRecommendedProductsAction, setCurrentRecommendationAction, setFormAction, toggleIsLoadingAction } from '@/store/email-recommendation-profiles/action';

const PageContent: React.FC<{}> = () => {
    const { translations } = useTranslation();
    const selectedWebsite = useSelectedWebsite();
    const appDispatch = useAppDispatch();
    const { isLoading: isSegmentListLoading, activeTabIndex, marketingProviderSegmentStats } = useAppSelector((state: RootState) => state.personalizedSegmentsState);
    const { isLoading: isEmailRecommendationLoading, recommendations, recTypes, isProductCardTagsLoading } = useAppSelector((state: RootState) => state.emailRecommendationProfilesState);
    const { isLoading: isFeaturePermissionLoading } = useAppSelector((state: RootState) => state.featurePermissionsState);
    const { isLoading: searchConfigurationsLoading } = useAppSelector((state: RootState) => state.searchConfigurationsState);
    const { featurePermissions } = useFeaturePermissions();
    const isPageLoading = isFeaturePermissionLoading
        || (featurePermissions[FeaturePermissionName.PERSONALIZED_SEGMENTS] && isSegmentListLoading)
        || (featurePermissions[FeaturePermissionName.EMAIL_RECOMMENDATIONS] && isEmailRecommendationLoading && isProductCardTagsLoading);

    useUrlQueryUpdate();

    useEffect(() => {
        async function initializePage() {
            if (!featurePermissions[FeaturePermissionName.EMAIL_RECOMMENDATIONS]
                && !featurePermissions[FeaturePermissionName.PERSONALIZED_SEGMENTS]) {
                appDispatch(toggleIsLoadingAction(false));
                return;
            }
            if (featurePermissions[FeaturePermissionName.EMAIL_RECOMMENDATIONS]) {
                appDispatch(getRecommendationsAction());
                appDispatch(getMarketingAutomationProvidersAction());
                appDispatch(getPersonalizationCategoriesAction());
                appDispatch(getPersonalizationSettingsBrandsAction());
                await appDispatch(getProductCardTagsAction());
            }
            if (featurePermissions[FeaturePermissionName.PERSONALIZED_SEGMENTS]) {
                appDispatch(getMarketingProvidersAction());
            }
            appDispatch(setActiveTabIndexAction());
            appDispatch(getProvidersAction());
        };
        if (selectedWebsite.siteId && !isFeaturePermissionLoading && !searchConfigurationsLoading) {
            initializePage();
        }
    }, [appDispatch, featurePermissions, isFeaturePermissionLoading, selectedWebsite, searchConfigurationsLoading]);


    useUrlParamHandler({
        param: 'editid',
        deps: [recommendations].length > 0 && !isPageLoading ? [recommendations] : [],
        onMatch: (id) => {
            const currentEmailRecommendation = recommendations.find(
                (recommendation: any) => recommendation.id === Number(id)
            );
            if (currentEmailRecommendation) {
                appDispatch(setActiveTabIndexAction(1));
                appDispatch(setCurrentRecommendationAction(currentEmailRecommendation));

                if (currentEmailRecommendation.recType === recTypes.TRENDING && currentEmailRecommendation.trendingType === 'site') {
                    appDispatch(getRecommendedProductsAction({
                        recType: currentEmailRecommendation.recType,
                        filter: currentEmailRecommendation.filter,
                        trendingType: currentEmailRecommendation.trendingType,
                        precision: currentEmailRecommendation.precision,
                        boostAndSorts: currentEmailRecommendation.boost
                    }));
                }
                appDispatch(setFormAction({ type: 'OPEN_EDIT_PROFILE_EDITOR' }));
            }
        },
    });

    const handleTabChange = (_event: React.SyntheticEvent, newValue: number) => appDispatch(setActiveTabIndexAction(newValue));

    return (
        <PageContentLayout>
            <PageSkeleton loading={isPageLoading} type={skeletonType.ADMIN_TABLE_SKELETON}>
                <>
                    <TabHeader>
                        <Tabs value={activeTabIndex} onChange={handleTabChange} aria-label='marketing automation tabs'>
                            <TabWithIcon
                                value={0}
                                data-automationtestid='PersonalizedSegments'
                                label={translations.marketingAutomation!.personalisedSegmentsTabLabel}
                                iconPosition='end'
                                isError={marketingProviderSegmentStats?.some(
                                    (item) => item?.status?.isConnected === false
                                ) ?? false}
                                icon={!featurePermissions[FeaturePermissionName.PERSONALIZED_SEGMENTS]
                                    ? <Icons.AddCircleOutlined />
                                    : marketingProviderSegmentStats?.find((item) => item?.status?.isConnected === false)
                                        ? <Icons.WarningAmberOutlined />
                                        : ''}
                            />
                            <TabWithIcon
                                value={1}
                                data-automationtestid='MessagingRecommendations'
                                label={translations.marketingAutomation!.messagingRecommendationsTabLabel}
                                iconPosition='end'
                                isError={false}
                                icon={!featurePermissions[FeaturePermissionName.EMAIL_RECOMMENDATIONS]
                                    ? <Icons.AddCircleOutlined />
                                    : ''}
                            />
                        </Tabs>
                    </TabHeader>
                    <TabContent>
                        <TabPanel value={activeTabIndex} index={0}>
                            <PersonalizedSegmentsTabContent />
                        </TabPanel>
                        <TabPanel value={activeTabIndex} index={1}>
                            <MessagingRecommendationTabContent />
                        </TabPanel>
                    </TabContent>
                </>
            </PageSkeleton>
        </PageContentLayout >
    );
};

export default PageContent;
