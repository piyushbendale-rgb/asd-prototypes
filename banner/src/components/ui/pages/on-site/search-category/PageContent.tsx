import React, { useEffect } from 'react';
import { getCampaignsAction } from '@/store/campaigns/action';
import FeaturePermissionName from '@/enums/feature-permission-name';
import MarketingPage from '@/components/ui/common/marketing-page/Index';
import PageContentLayout from '@/components/ui/common/page-content-layout/Index';
import PageSkeleton, { skeletonType } from '@/components/ui/common/loader/page-skeleton/Index';
import { PageContentContainer } from '@/components/ui/pages/on-site/search-category/styles/PageContent.style';
import EnableDisabledSearchCategory from '@/components/ui/pages/on-site/search-category/EnableDisabledSearchCategory';
import { useAppDispatch, useSelectedWebsite, useFeaturePermissions, useSearchConfigurations, useTranslation } from '@/store';

const PageContent = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const selectedWebsite = useSelectedWebsite();
    const { isLoading } = useSearchConfigurations();
    const { featurePermissions } = useFeaturePermissions();

    useEffect(() => {
        if (selectedWebsite.siteId && Object.keys(featurePermissions).length > 0) {
            appDispatch(getCampaignsAction());
        }
    }, [appDispatch, selectedWebsite, featurePermissions]);

    return (
        <PageContentLayout>
            <PageSkeleton loading={isLoading} type={skeletonType.MARKETING_PAGE_SKELETON}>
                <PageContentContainer>
                    {!featurePermissions[FeaturePermissionName.PERSONALIZED_SEARCH]
                        ? <MarketingPage
                            headerTitle={translations.searchAndCategory!.marketingSearchCategoryHeaderTitle}
                            headerIcon='ManageSearchOutlined'
                            title={translations.searchAndCategory!.marketingSearchCategoryTitle}
                            subtitle={translations.searchAndCategory!.marktetingSearchCategorySubTitle}
                            CntCustomerSuccessText={translations.searchAndCategory!.ContactCustomerSuccessText}
                            CustomerSuccessEmailID="success@athoscommerce.com"
                        />
                        : <EnableDisabledSearchCategory />}
                </PageContentContainer>
            </PageSkeleton>
        </PageContentLayout>
    );
};

export default PageContent;
