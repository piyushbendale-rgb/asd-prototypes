import { useEffect } from 'react';
import { useRouter } from 'next/router';
import { FeedFormatType } from '@/enums/feed-format-type';
import { getScheduleInfoAction } from '@/store/feeds/action';
import { useAppSelector, RootState, useAppDispatch } from '@/store';
import PageContentLayout from '@/components/ui/common/page-content-layout/Index';
import { getStoreConfigurationsAction } from '@/store/store-configuration/action';
import JSONForm from '@/components/ui/pages/data-connectors/data-sources/json/JSONForm';
import PageSkeleton, { skeletonType } from '@/components/ui/common/loader/page-skeleton/Index';

const PageContent = () => {
    const router = useRouter();
    const appDispatch = useAppDispatch();
    const { firstFeed, feeds, isLoading, ifDataSourceOverrided } = useAppSelector((state: RootState) => state.feedsState);

    useEffect(() => {
        if (feeds.length > 0) {
            if (
                firstFeed.format === FeedFormatType.JSON ||
                !firstFeed.format || ifDataSourceOverrided
            ) {
                appDispatch(getScheduleInfoAction());
                appDispatch(getStoreConfigurationsAction());
            }
            else {
                router.push('/data-connectors/data-sources');
            }
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [appDispatch, router, feeds]);

    return (
        <PageContentLayout>
            <PageSkeleton
                loading={isLoading}
                type={skeletonType.ADMIN_TABLE_SKELETON}
            >
                <JSONForm />
            </PageSkeleton>
        </PageContentLayout>
    );
};

export default PageContent;
