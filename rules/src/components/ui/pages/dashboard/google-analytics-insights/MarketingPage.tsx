import React from 'react';
import Image from 'next/image';
import { useTranslation } from '@/store';
import Box from '@/components/ui/common/elements/layout/Box';
import Button from '@/components/ui/common/elements/input/Button/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';
import GoogleAnalyticsInsightsMarketingPage from '@/assets/images/dashboard-google-analytics-insights-marketing-page.png';
import { Container, Content, LeftContent, RightContent } from '@/components/ui/pages/dashboard/google-analytics-insights/styles/MarketingPage.style';

const MarketingPage = () => {
    const { translations } = useTranslation();
    return (
        <Container>
            <Content>
                <LeftContent>
                    <Box>
                        <Typography>{translations.dashboard!.marketingPageTitle}</Typography>
                        <Typography>{translations.dashboard!.marketingPageSubTitle}</Typography>
                        <Button variant='contained' href='/data-connectors/external-authorizations/google-analytics'>
                            {translations.dashboard!.marketingPageButton}
                        </Button>
                    </Box>
                </LeftContent>
                <RightContent><Image src={GoogleAnalyticsInsightsMarketingPage} alt={translations.dashboard!.marketingPageImageAltText} /></RightContent>
            </Content>
        </Container>
    );
};

export default MarketingPage;
