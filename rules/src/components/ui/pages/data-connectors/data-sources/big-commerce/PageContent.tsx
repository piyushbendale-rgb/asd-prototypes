import { useEffect } from 'react';
import { useRouter } from 'next/router';
import { FeedFormatType } from '@/enums/feed-format-type';
import { useLDClient } from 'launchdarkly-react-client-sdk';
import { FeatureFlagName } from '@/enums/feature-flag-name';
import { getScheduleInfoAction } from '@/store/feeds/action';
import { useAppSelector, RootState, useAppDispatch } from '@/store';
import PageContentLayout from '@/components/ui/common/page-content-layout/Index';
import { getStoreConfigurationsAction } from '@/store/store-configuration/action';
import { getBigCommerceConfigurationAction } from '@/store/big-commerce-etl/action';
import PageSkeleton, { skeletonType } from '@/components/ui/common/loader/page-skeleton/Index';
import { getDeltaSyncScheduleInfoAction, getFeedDeltaOptionsAction } from '@/store/feed-delta-options/action';
import BigCommerceForm from '@/components/ui/pages/data-connectors/data-sources/big-commerce/BigCommerceForm';

const PageContent = () => {
    const router = useRouter();
    const ldClient = useLDClient();
    const appDispatch = useAppDispatch();
    const { isLoading: isBigCommerceEtlLoading } = useAppSelector((state: RootState) => state.bigCommerceEtlState);
    const { firstFeed, feeds, isLoading, ifDataSourceOverrided } = useAppSelector((state: RootState) => state.feedsState);

    useEffect(() => {
        if (feeds.length > 0) {
            if (
                firstFeed.format === FeedFormatType.BIG_COMMERCE ||
                !firstFeed.format || ifDataSourceOverrided
            ) {
                appDispatch(getScheduleInfoAction());
                appDispatch(getBigCommerceConfigurationAction());
                appDispatch(getStoreConfigurationsAction());

                if (ldClient?.variation(FeatureFlagName.FEATURE_FLAG_FEED_DELTA_INDEXING_ENABLED, false) || false) {
                    appDispatch(getFeedDeltaOptionsAction());
                    appDispatch(getDeltaSyncScheduleInfoAction());
                }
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
                loading={isLoading || isBigCommerceEtlLoading}
                type={skeletonType.ADMIN_TABLE_SKELETON}
            >
                <BigCommerceForm />
            </PageSkeleton>
        </PageContentLayout>
    );
};

export default PageContent;
