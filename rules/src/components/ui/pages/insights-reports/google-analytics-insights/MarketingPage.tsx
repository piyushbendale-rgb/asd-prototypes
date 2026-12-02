import React from 'react';
import Image from 'next/image';
import { useTranslation } from '@/store';
import Box from '@/components/ui/common/elements/layout/Box';
import Button from '@/components/ui/common/elements/input/Button/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';
import GoogleAnalyticsInsightsMarketingPage from '@/assets/images/google-analytics-insights-marketing-page.png';
import { Container, Content, LeftContent, RightContent } from '@/components/ui/pages/insights-reports/google-analytics-insights/styles/MarketingPage.style';

const MarketingPage = () => {
    const { translations } = useTranslation();
    return (
        <Container>
            <Content>
                <LeftContent>
                    <Box>
                        <Typography>{translations.googleAnalyticsInsightsReport!.marketingPageTitle}</Typography>
                        <Typography>{translations.googleAnalyticsInsightsReport!.marketingPageSubTitle}</Typography>
                        <Button variant='contained' href='/data-connectors/external-authorizations/google-analytics'>
                            {translations.googleAnalyticsInsightsReport!.marketingPageButton}
                        </Button>
                    </Box>
                </LeftContent>
                <RightContent><Image src={GoogleAnalyticsInsightsMarketingPage} alt={translations.googleAnalyticsInsightsReport!.marketingPageImageAltText} /></RightContent>
            </Content>
        </Container>
    );
};

export default MarketingPage;
