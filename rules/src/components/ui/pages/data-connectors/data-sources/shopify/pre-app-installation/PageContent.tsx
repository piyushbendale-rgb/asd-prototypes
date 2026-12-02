import { useEffect } from 'react';
import { useRouter } from 'next/router';
import TopBubble from '@/assets/images/top-bubble.png';
import { useAppDispatch, useTranslation } from '@/store';
import ShopifyImage from '@/assets/images/shopify-img.png';
import Box from '@/components/ui/common/elements/layout/Box';
import BottomBubble from '@/assets/images/bottom-bubble.png';
import { getShopifyEtlAuthorizationUrlAction } from '@/store/shopify-etl/action';
import PageContentLayout from '@/components/ui/common/page-content-layout/Index';
import { Loading, BottomBubbleComponent, Container, TopBubbleComponent, ShopifyLogoComponent } from '@/components/ui/pages/data-connectors/data-sources/shopify/pre-app-installation/styles/PageContent.style';

const PageContent = () => {
    const router = useRouter();
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();

    useEffect(() => {
        const initPreAppInstallationFlow = async () => {
            const { shop } = router.query;

            const authorizationUrl = await appDispatch(getShopifyEtlAuthorizationUrlAction('app-installation', String(shop), false));
            if (authorizationUrl) {
                window.location.href = `${authorizationUrl}`;
            }
        };
        initPreAppInstallationFlow();
    }, [appDispatch, router]);

    return (
        <PageContentLayout>
            <Container>
                <Box>
                    <TopBubbleComponent src={TopBubble} alt="Top Bubble" />
                    <ShopifyLogoComponent sx={{ ml: '28px' }} src={ShopifyImage} alt="Shopify Logo" />
                    <Loading>{translations.miscellaneous!.shopifyRedirection}</Loading>
                    <BottomBubbleComponent src={BottomBubble} alt="Bottom Bubble" />
                </Box>
            </Container>
        </PageContentLayout >
    );
};

export default PageContent;
