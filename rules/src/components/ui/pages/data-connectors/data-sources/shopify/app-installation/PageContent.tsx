import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import TopBubble from '@/assets/images/top-bubble.png';
import BottomBubble from '@/assets/images/bottom-bubble.png';
import Box from '@/components/ui/common/elements/layout/Box';
import { InstallSteps } from '@/enums/shopify-app-installation-steps';
import AthosLogo from '@/assets/images/logos/athos-logo-home-page.png';
import PageContentLayout from '@/components/ui/common/page-content-layout/Index';
import { getStoreConfigurationsAction } from '@/store/store-configuration/action';
import { RootState, useAppDispatch, useAppSelector, useFeeds, useTranslation } from '@/store';
import AppInstallationForm from '@/components/ui/pages/data-connectors/data-sources/shopify/app-installation/AppInstallationForm';
import { Loading, BottomBubbleComponent, Container, TopBubbleComponent, AthosLogoComponent } from '@/components/ui/pages/data-connectors/data-sources/shopify/app-installation/styles/PageContent.style';

const PageContent = () => {
    const { translations } = useTranslation();
    const appDispatch = useAppDispatch();
    const feeds = useFeeds().feeds;
    const { isAuthSuccessful } = useAppSelector((state: RootState) => state.authState);
    const router = useRouter();
    const [installStep, setInstallStep] = useState<InstallSteps | null>(null);

    useEffect(() => {
        const initInstallationFlow = async () => {
            const { code, hmac, host, shop, timestamp } = router.query;

            if (isAuthSuccessful === null) return;

            if (isAuthSuccessful) {
                if (!code || !hmac || !host || !shop || !timestamp) {
                    setInstallStep(InstallSteps.ERROR);
                } else {
                    setInstallStep(InstallSteps.CHOOSE_WEBSITE);
                }
            } else {
                router.push('/signin');
            }
        };
        initInstallationFlow();
    }, [isAuthSuccessful, router]);

    useEffect(() => {
        if (feeds.length > 0) appDispatch(getStoreConfigurationsAction());
    }, [appDispatch, feeds]);

    return (
        <PageContentLayout>
            <Container>
                {/*TODO: Add Auth check once in place  isAuthSuccessful */}
                <Box>
                    <TopBubbleComponent src={TopBubble} alt="Top Bubble" />
                    <AthosLogoComponent
                        sx={feeds.length === 0 || installStep === null
                            ? { ml: '28px' }
                            : {}
                        }
                        src={AthosLogo} alt="Athos Logo"
                    />
                    {(feeds.length === 0 || installStep === null)
                        ? <Loading>{translations.miscellaneous!.redirecting}</Loading>
                        : <AppInstallationForm
                            installStep={installStep}
                            setInstallStep={setInstallStep}
                        />
                    }
                    <BottomBubbleComponent src={BottomBubble} alt="Bottom Bubble" />
                </Box>
            </Container>
        </PageContentLayout >
    );
};

export default PageContent;
