import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import TopBubble from '@/assets/images/top-bubble.png';
import BottomBubble from '@/assets/images/bottom-bubble.png';
import Box from '@/components/ui/common/elements/layout/Box';
import AthosLogo from '@/assets/images/logos/athos-logo-home-page.png';
import { InstallSteps } from '@/enums/adobe-commerceapp-installation-steps';
import { RootState, useAppSelector, useFeeds, useTranslation } from '@/store';
import PageContentLayout from '@/components/ui/common/page-content-layout/Index';
import AppInstallationForm from '@/components/ui/pages/data-connectors/data-sources/adobe-commerce/app-installation/AppInstallationForm';
import { Loading, BottomBubbleComponent, Container, TopBubbleComponent, AthosLogoComponent } from '@/components/ui/pages/data-connectors/data-sources/adobe-commerce/app-installation/styles/PageContent.style';

const PageContent = () => {
    const { translations } = useTranslation();
    const { feeds } = useFeeds();
    const { isAuthSuccessful } = useAppSelector((state: RootState) => state.authState);
    const router = useRouter();
    const [installStep, setInstallStep] = useState<InstallSteps | null>(null);

    useEffect(() => {
        const initInstallationFlow = async () => {
            const { oauth_consumer_key, success_call_back } = router.query;

            if (isAuthSuccessful === null) return;

            if (isAuthSuccessful) {
                if (!oauth_consumer_key || !success_call_back) {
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

    return (
        <PageContentLayout>
            <Container>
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
