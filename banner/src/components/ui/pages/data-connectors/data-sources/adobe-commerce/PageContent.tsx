import { useEffect } from 'react';
import { useRouter } from 'next/router';
import { FeedFormatType } from '@/enums/feed-format-type';
import { getScheduleInfoAction } from '@/store/feeds/action';
import { RootState, useAppSelector, useAppDispatch } from '@/store';
import PageContentLayout from '@/components/ui/common/page-content-layout/Index';
import { getStoreConfigurationsAction } from '@/store/store-configuration/action';
import { getAdobeCommerceConfigurationAction } from '@/store/adobe-commerce-etl/action';
import PageSkeleton, { skeletonType } from '@/components/ui/common/loader/page-skeleton/Index';
import AdobeCommerceForm from '@/components/ui/pages/data-connectors/data-sources/adobe-commerce/AdobeCommerceForm';
import { Wrapper } from '@/components/ui/pages/data-connectors/data-sources/adobe-commerce/styles/PageContent.style';

const PageContent = () => {
    const router = useRouter();
    const appDispatch = useAppDispatch();
    const { isLoading: isAdobeCommereEtlLoading } = useAppSelector((state: RootState) => state.adobeCommerceEtlState);
    const { firstFeed, feeds, isLoading, ifDataSourceOverrided } = useAppSelector((state: RootState) => state.feedsState);

    useEffect(() => {
        if (feeds.length > 0) {
            if (
                firstFeed.format === FeedFormatType.ADOBE_COMMERCE ||
                !firstFeed.format || ifDataSourceOverrided
            ) {
                appDispatch(getScheduleInfoAction());
                appDispatch(getAdobeCommerceConfigurationAction());
                appDispatch(getStoreConfigurationsAction());
            }
            else {
                router.push('/data-connectors/data-sources');
            }
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [appDispatch, router, feeds]);

    return (
        <Wrapper>
            <PageContentLayout>
                <PageSkeleton
                    loading={isLoading || isAdobeCommereEtlLoading}
                    type={skeletonType.ADMIN_TABLE_SKELETON}
                >
                    <AdobeCommerceForm />
                </PageSkeleton>
            </PageContentLayout>
        </Wrapper>
    );
};

export default PageContent;
