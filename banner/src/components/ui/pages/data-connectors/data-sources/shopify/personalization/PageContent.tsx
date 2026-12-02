import { useRouter } from 'next/router';
import { useEffect, useRef } from 'react';
import { getFeedsAction } from '@/store/feeds/action';
import TopBubble from '@/assets/images/top-bubble.png';
import Box from '@/components/ui/common/elements/layout/Box';
import BottomBubble from '@/assets/images/bottom-bubble.png';
import AthosLogo from '@/assets/images/logos/athos-logo-home-page.png';
import PageContentLayout from '@/components/ui/common/page-content-layout/Index';
import { getStoreConfigurationsAction } from '@/store/store-configuration/action';
import { grantShopifyEtlPersonalizationAccessAction } from '@/store/shopify-etl/action';
import { useAppSelector, RootState, useAppDispatch, useSelectedWebsite, useTranslation } from '@/store';
import { BottomBubbleComponent, Container, TopBubbleComponent, AthosLogoComponent, Loading } from '@/components/ui/pages/data-connectors/data-sources/shopify/personalization/styles/PageContent.style';

const PageContent = () => {
    const router = useRouter();
    const { translations } = useTranslation();
    const { siteId } = useSelectedWebsite();
    const appDispatch = useAppDispatch();
    const { feeds } = useAppSelector((state: RootState) => state.feedsState);
    const hasRun = useRef(false);

    const handleShopifyPersonalizationEnablement = async () => {
        try {
            await appDispatch(getStoreConfigurationsAction());
            if (router.query.code) {
                await appDispatch(grantShopifyEtlPersonalizationAccessAction(router.query.code as string, router.query.shop as string));
                await appDispatch(getFeedsAction());
                router.push('/data-connectors/data-sources/shopify?storeDataAccess=true');
            }
        } catch (err) {
            // eslint-disable-next-line no-console
            console.log(err);
        }
    };

    useEffect(() => {
        if (siteId && feeds.length > 0 && !hasRun.current) {
            //TODO: remove useref logic
            hasRun.current = true;
            handleShopifyPersonalizationEnablement();
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [siteId, feeds]);

    return (
        <PageContentLayout>
            <Container>
                <Box>
                    <TopBubbleComponent src={TopBubble} alt="Top Bubble" />
                    <AthosLogoComponent sx={{ ml: '28px' }} src={AthosLogo} alt="Athos Logo" />
                    <Loading>{translations.miscellaneous!.redirecting}</Loading>
                    <BottomBubbleComponent src={BottomBubble} alt="Bottom Bubble" />
                </Box>
            </Container>
        </PageContentLayout >
    );
};

export default PageContent;
