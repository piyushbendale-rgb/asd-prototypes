import React, { useEffect } from 'react';
import { ReportingPeriod } from '@/store/insights/slice';
import Box from '@/components/ui/common/elements/layout/Box';
import Typography from '@/components/ui/common/elements/layout/Typography';
import PageContentLayout from '@/components/ui/common/page-content-layout/Index';
import CustomCircleLoader from '@/components/ui/common/custom-circle-loader/Index';
import Visits from '@/components/ui/pages/insights-reports/google-analytics-insights/Visits';
import Orders from '@/components/ui/pages/insights-reports/google-analytics-insights/Orders';
import PageSkeleton, { skeletonType } from '@/components/ui/common/loader/page-skeleton/Index';
import Revenue from '@/components/ui/pages/insights-reports/google-analytics-insights/Revenue';
import DateRangeSelectorDropdown from '@/components/ui/common/custom-date-range-selector/Index';
import { RootState, useAppDispatch, useAppSelector, useSelectedWebsite, useTranslation } from '@/store';
import { ErrorBanner } from '@/components/ui/pages/insights-reports/google-analytics-insights/ErrorBanner';
import SearchSummary from '@/components/ui/pages/insights-reports/google-analytics-insights/SearchSummary';
import MarketingPage from '@/components/ui/pages/insights-reports/google-analytics-insights/MarketingPage';
import ShoppersImpact from '@/components/ui/pages/insights-reports/google-analytics-insights/ShoppersImpact';
import { getGoogleAnalyticsInsightAction, setReportingDatesAction, toggleGooleAnalyticsInsightsCircularLoading } from '@/store/insights/action';
import { Container, ChartContainer, SiteSearchContainer, Header } from '@/components/ui/pages/insights-reports/google-analytics-insights/styles/PageContent.style';

const PageContent = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const selectedWebsite = useSelectedWebsite();
    const { isGoogleAnalyticsInsightLoading, reportingDates, gooleAnalyticsInsightsCircularLoading, gooleAnalyticsInsightsMarketingPage, errorNote } = useAppSelector((state: RootState) => state.insightsState);

    const handleDateUpdate = async (startDate: string, endDate: string, period: ReportingPeriod) => {
        appDispatch(setReportingDatesAction(startDate, endDate, period));
        appDispatch(toggleGooleAnalyticsInsightsCircularLoading(true));

        try {
            await appDispatch(getGoogleAnalyticsInsightAction());
        } finally {
            appDispatch(toggleGooleAnalyticsInsightsCircularLoading(false));
        }
    };

    useEffect(() => {
        if (selectedWebsite.siteId) {
            appDispatch(getGoogleAnalyticsInsightAction());
        }
    }, [appDispatch, selectedWebsite.siteId]);

    return (
        <PageContentLayout>
            <PageSkeleton loading={isGoogleAnalyticsInsightLoading} type={skeletonType.TABLE_WITH_SEARCH_SKELETON}>
                {gooleAnalyticsInsightsMarketingPage || errorNote !== null
                    ? <>
                        <ErrorBanner />
                        <MarketingPage />
                    </>
                    : <Container>
                        <CustomCircleLoader isLoading={gooleAnalyticsInsightsCircularLoading} />
                        <SiteSearchContainer>
                            <Header>
                                <Typography>{translations.googleAnalyticsInsightsReport!.siteSearchImpactTitle}</Typography>
                                <DateRangeSelectorDropdown
                                    onUpdate={handleDateUpdate}
                                    periods={[7, 14, 30]}
                                    initialPeriod={reportingDates?.period}
                                    initialStartDate={reportingDates?.startDate}
                                    initialEndDate={reportingDates?.endDate}
                                    customDateUpdateLabel={translations.googleAnalyticsInsightsReport!.customDateUpdateLabel}
                                    customLastDateLabel={translations.googleAnalyticsInsightsReport!.customLastDateLabel}
                                    customDateLabel={translations.googleAnalyticsInsightsReport!.customDateLabel}
                                    customTextLabel={translations.googleAnalyticsInsightsReport!.customTextLabel}
                                    startDateLabel={translations.googleAnalyticsInsightsReport!.startDateLabel}
                                    endDateLabel={translations.googleAnalyticsInsightsReport!.endDateLabel}
                                    dateErrorTextLabel={translations.googleAnalyticsInsightsReport!.dateErrorText}
                                />
                            </Header>
                            <Box>
                                <ShoppersImpact />
                                <SearchSummary />
                            </Box>
                        </SiteSearchContainer>
                        <ChartContainer>
                            <Visits />
                            <Orders />
                            <Revenue />
                        </ChartContainer>
                    </Container>
                }
            </PageSkeleton>
        </PageContentLayout>
    );
};

export default PageContent;
