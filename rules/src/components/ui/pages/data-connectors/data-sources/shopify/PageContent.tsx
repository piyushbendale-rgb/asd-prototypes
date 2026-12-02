import { useEffect } from 'react';
import { useRouter } from 'next/router';
import { FeedFormatType } from '@/enums/feed-format-type';
import { FeatureFlagName } from '@/enums/feature-flag-name';
import { useLDClient } from 'launchdarkly-react-client-sdk';
import { getScheduleInfoAction } from '@/store/feeds/action';
import StaticAlertBar from '@/components/ui/common/static-alert-bar/Index';
import PageContentLayout from '@/components/ui/common/page-content-layout/Index';
import { getStoreConfigurationsAction } from '@/store/store-configuration/action';
import { useAppSelector, RootState, useAppDispatch, useTranslation } from '@/store';
import PageSkeleton, { skeletonType } from '@/components/ui/common/loader/page-skeleton/Index';
import ShopifyForm from '@/components/ui/pages/data-connectors/data-sources/shopify/ShopifyForm';
import { OwnerTypes } from '@/components/ui/pages/data-connectors/data-sources/shopify/constants';
import { getDeltaSyncScheduleInfoAction, getFeedDeltaOptionsAction } from '@/store/feed-delta-options/action';
import { getShopifyEtlConfigurationAction, getShopifyEtlScopesAction, setFormAction, getMetaFieldDefinitionsAction } from '@/store/shopify-etl/action';

const PageContent = () => {
    const router = useRouter();
    const ldClient = useLDClient();
    const { translations } = useTranslation();
    const appDispatch = useAppDispatch();
    const { isShopifyUninstalled, isLoading: isShopifyEtlLoading } = useAppSelector((state: RootState) => state.shopifyEtlState);
    const { firstFeed, feeds, isLoading, ifDataSourceOverrided } = useAppSelector((state: RootState) => state.feedsState);

    useEffect(() => {
        if (feeds.length > 0) {
            if (
                firstFeed.format === FeedFormatType.SHOPIFY ||
                !firstFeed.format || ifDataSourceOverrided
            ) {
                appDispatch(getScheduleInfoAction());
                appDispatch(getStoreConfigurationsAction());
                appDispatch(getShopifyEtlConfigurationAction());
                appDispatch(getShopifyEtlScopesAction(ldClient?.variation(FeatureFlagName.FEATURE_FLAG_SHOPIFY_UPCOMING_SCOPE_ENABLED, false) || false));

                if (ldClient?.variation(FeatureFlagName.FEATURE_FLAG_FEED_DELTA_INDEXING_ENABLED, false) || false) {
                    appDispatch(getFeedDeltaOptionsAction());
                    appDispatch(getDeltaSyncScheduleInfoAction());
                }

                if (router.query.storeDataAccess) {
                    appDispatch(setFormAction({ type: 'OPEN_STORE_DATA_ACCESS_DIALOG' }));
                }

                if (firstFeed.name) {
                    appDispatch(getMetaFieldDefinitionsAction(OwnerTypes[firstFeed?.name]));
                }
            }
            else {
                router.push('/data-connectors/data-sources');
            }
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [appDispatch, ldClient, router, feeds]);

    return (
        <PageContentLayout>
            <PageSkeleton
                loading={isLoading || isShopifyEtlLoading}
                type={skeletonType.TAB_FORM_VIEW_SKELETON}
            >
                <>
                    <StaticAlertBar
                        open={isShopifyUninstalled}
                        message={translations.shopify!.shopifyAppUninstalledMessage
                            ?.replace('_shop_', firstFeed.username?.replace('.myshopify.com', '') ?? '')
                        }
                    />
                    <ShopifyForm />
                </>
            </PageSkeleton>
        </PageContentLayout>
    );
};

export default PageContent;
