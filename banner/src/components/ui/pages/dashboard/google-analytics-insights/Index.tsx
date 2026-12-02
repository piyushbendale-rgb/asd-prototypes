import React from 'react';
import Link from '@/components/ui/common/link/Index';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import Typography from '@/components/ui/common/elements/layout/Typography';
import CustomCircleLoader from '@/components/ui/common/custom-circle-loader/Index';
import Session from '@/components/ui/pages/dashboard/google-analytics-insights/Session';
import { RootState, useAppSelector, useSelectedWebsite, useTranslation } from '@/store';
import GoogleAnalyticsInsightsImpactType from '@/enums/google-analytics-insights-impact-type';
import MarketingPage from '@/components/ui/pages/dashboard/google-analytics-insights/MarketingPage';
import { ErrorBanner } from '@/components/ui/pages/dashboard/google-analytics-insights/ErrorBanner';
import ConversionRate from '@/components/ui/pages/dashboard/google-analytics-insights/ConversionRate';
import RevenuePerSession from '@/components/ui/pages/dashboard/google-analytics-insights/RevenuePerSession';
import TotalSearchRevenue from '@/components/ui/pages/dashboard/google-analytics-insights/TotalSearchRevenue';
import { Container, SiteSearchContainer, Header, ValueBox, Main, AverageContainer, RevenueContainer, GraphContainer } from '@/components/ui/pages/dashboard/google-analytics-insights/styles/Index.style';

const GoogleAnalyticsInsights = () => {
    const { translations } = useTranslation();
    const selectedWebsite = useSelectedWebsite();
    const { googleAnalyticsInsightProcessed, gooleAnalyticsInsightsCircularLoading, gooleAnalyticsInsightsMarketingPage, errorNote } = useAppSelector((state: RootState) => state.insightsState);
    const ImpactIconAverageOrderValue = googleAnalyticsInsightProcessed?.averageOrderValueImpactType === GoogleAnalyticsInsightsImpactType.MORE
        ? Icons.Add
        : googleAnalyticsInsightProcessed?.averageOrderValueImpactType === GoogleAnalyticsInsightsImpactType.LESS
            ? Icons.Remove
            : Icons.RemoveOutlined;

    const ImpactIconConversionRate = googleAnalyticsInsightProcessed?.conversionRateImpactType === GoogleAnalyticsInsightsImpactType.MORE
        ? Icons.Add
        : googleAnalyticsInsightProcessed?.conversionRateImpactType === GoogleAnalyticsInsightsImpactType.LESS
            ? Icons.Remove
            : Icons.RemoveOutlined;
    return (
        <>
            {gooleAnalyticsInsightsMarketingPage || errorNote !== null
                ? <>
                    <ErrorBanner />
                    <MarketingPage />
                </>
                : <Container>
                    <SiteSearchContainer>
                        <Header>
                            <Typography>
                                {translations.dashboard!.googleAnalyticsInsightsTitle}
                            </Typography>
                            <Box>
                                <Link href='/insights-reports/google-analytics-insights'>
                                    <Icons.ArrowOutwardOutlined />
                                </Link>
                            </Box>
                        </Header>
                    </SiteSearchContainer>
                    <Main>
                        <CustomCircleLoader isLoading={gooleAnalyticsInsightsCircularLoading} />
                        <AverageContainer>
                            <ValueBox>
                                <Typography>
                                    {selectedWebsite?.currencyCode ?? ''}{' '}
                                    {googleAnalyticsInsightProcessed?.averageOrderValueWithSearch.toFixed(2) ?? 0}{' '}
                                    <span>
                                        <ImpactIconAverageOrderValue />{googleAnalyticsInsightProcessed?.averageOrderValueImpactMultiplier.toFixed(1) ?? 0}&times;
                                    </span>
                                </Typography>
                                <Typography>
                                    {translations.dashboard!.averageOrderValueLabel}
                                </Typography>
                            </ValueBox>
                            <GraphContainer>
                                <Session />
                                <RevenuePerSession />
                                <ConversionRate />
                            </GraphContainer>
                        </AverageContainer>
                        <RevenueContainer sx={{ border: 'none' }}>
                            <ValueBox>
                                <Typography>
                                    {selectedWebsite?.currencyCode ?? ''}{' '}
                                    {Number(googleAnalyticsInsightProcessed?.revenueWithSearch ?? 0).toFixed(2).toLocaleString()}{' '}
                                    <span><ImpactIconConversionRate />{googleAnalyticsInsightProcessed?.conversionRateImpactMultiplier.toFixed(1) ?? 0}&times;</span>
                                </Typography>
                                <Typography>
                                    {translations.dashboard!.totalSearchRevenueLabel}
                                </Typography>
                            </ValueBox>
                            <GraphContainer>
                                <TotalSearchRevenue />
                            </GraphContainer>
                        </RevenueContainer>
                    </Main>
                </Container>
            }
        </>
    );
};

export default GoogleAnalyticsInsights;
