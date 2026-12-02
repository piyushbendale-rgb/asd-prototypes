import React, { useEffect } from 'react';
import useUrlQueryUpdate from '@/hooks/useUrlQueryUpdate';
import Box from '@/components/ui/common/elements/layout/Box';
import FeaturePermissionName from '@/enums/feature-permission-name';
import MarketingPage from '@/components/ui/common/marketing-page/Index';
import MaxLimitBanner from '@/components/ui/common/max-limit-banner/Index';
import PageContentLayout from '@/components/ui/common/page-content-layout/Index';
import { MAX_BADGES } from '@/components/ui/pages/visual-promotions/badges/constants';
import BadgesContent from '@/components/ui/pages/visual-promotions/badges/BadgesContent';
import PageSkeleton, { skeletonType } from '@/components/ui/common/loader/page-skeleton/Index';
import { MarketingContainer } from '@/components/ui/pages/visual-promotions/badges/styles/BadgesList.style';
import { getBadgesAction, getTemplatesAndLocationsAction, setBadgesActiveTabIndexAction } from '@/store/badges/action';
import { RootState, useAppDispatch, useAppSelector, useFeaturePermissions, useSelectedWebsite, useTranslation } from '@/store';

const PageContent: React.FC<{}> = () => {
    const appDispatch = useAppDispatch();
    const { isLoading, badges } = useAppSelector((state: RootState) => state.badgesState);
    const { isLoading: isFeaturePermissionLoading } = useAppSelector((state: RootState) => state.featurePermissionsState);
    const { translations } = useTranslation();
    const selectedWebsite = useSelectedWebsite();
    const { featurePermissions } = useFeaturePermissions();

    useUrlQueryUpdate();

    useEffect(() => {
        if (selectedWebsite.siteId && featurePermissions[FeaturePermissionName.CUSTOMER_CONFIGURED_BADGES]) {
            appDispatch(getBadgesAction());
            appDispatch(getTemplatesAndLocationsAction());
        }
        appDispatch(setBadgesActiveTabIndexAction());
    }, [appDispatch, selectedWebsite, featurePermissions]);


    const isBadgesLoading = isFeaturePermissionLoading || (featurePermissions[FeaturePermissionName.CUSTOMER_CONFIGURED_BADGES] && isLoading);

    return (
        <PageContentLayout>
            <PageContentLayout>
                <PageSkeleton loading={isBadgesLoading} type={skeletonType.TABLE_SKELETON}>
                    <Box sx={{ width: '100%' }}>
                        {!featurePermissions[FeaturePermissionName.CUSTOMER_CONFIGURED_BADGES]
                            ? <MarketingContainer>
                                <MarketingPage
                                    headerTitle={translations.badges!.marketingBadgesHeaderTitle}
                                    headerIcon='ViewAgendaOutlined'
                                    title={translations.badges!.marketingBadgesTitle}
                                    subtitle={translations.badges!.marktetingBadgeSubTitle}
                                    CntCustomerSuccessText={translations.badges!.ContactCustomerSuccessText}
                                    CustomerSuccessEmailID="success@athoscommerce.com"
                                />
                            </MarketingContainer>
                            : <>
                                <Box sx={{ marginInline: '24px', mb: '20px' }}>
                                    <MaxLimitBanner
                                        message={translations.badges!.maxBadgesLimitReached}
                                        maxLimit={MAX_BADGES}
                                        currentRecordsCount={badges.length}
                                    />
                                </Box>
                                <Box sx={{ width: '100%' }}>
                                    <BadgesContent />
                                </Box>
                            </>
                        }
                    </Box>
                </PageSkeleton>
            </PageContentLayout>
        </PageContentLayout>
    );
};

export default PageContent;
