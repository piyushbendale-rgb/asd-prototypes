import { useRouter } from 'next/router';
import React, { useEffect, useState } from 'react';
import { useAppConfig, useSelectedWebsite } from '@/store';
import { useLDClient } from 'launchdarkly-react-client-sdk';
import { FeatureFlagName } from '@/enums/feature-flag-name';
import AskloMarketingPage from '@/components/ui/pages/asklo/AskloMarketingPage';
import PageContentLayout from '@/components/ui/common/page-content-layout/Index';
import PageSkeleton, { skeletonType } from '@/components/ui/common/loader/page-skeleton/Index';
import MarketingDisableFeaturePage from '@/components/ui/pages/asklo/MarketingDisbaleFeaturePage';
import { PageContentContainer } from '@/components/ui/pages/asklo/styles/AskloMarketingPage.styles';

const PageContent = () => {
    const ldClient = useLDClient();
    const selectedWebsite = useSelectedWebsite();
    const router = useRouter();
    const { isLaunchDarklyReady } = useAppConfig();
    const [isShopifyPlatform, setIsShopifyPlatform] = useState<boolean | null>(null);

    useEffect(() => {
        const checkFeatureFlagAndNavigate = async () => {
            if (isLaunchDarklyReady && selectedWebsite.siteId) {
                await ldClient?.waitForInitialization();
                const isEnabled = await ldClient?.variation(FeatureFlagName.ASKLO_FEATURE_ENABLE, false);
                setIsShopifyPlatform(isEnabled);
            } else if (isLaunchDarklyReady !== null) {
                setIsShopifyPlatform(false);
            }
        };
        checkFeatureFlagAndNavigate();
    }, [selectedWebsite, ldClient, isLaunchDarklyReady, router]);

    return (
        <PageContentLayout>
            <PageSkeleton
                loading={isShopifyPlatform === null}
                type={skeletonType.MARKETING_PAGE_SKELETON}
            >
                <PageContentContainer>
                    {isShopifyPlatform === true
                        ? <AskloMarketingPage />
                        : <MarketingDisableFeaturePage />
                    }
                </PageContentContainer>
            </PageSkeleton>
        </PageContentLayout>
    );
};

export default PageContent;
