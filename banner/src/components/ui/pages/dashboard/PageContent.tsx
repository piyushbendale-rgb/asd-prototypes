import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc';
import React, { useEffect } from 'react';
import { ReportingPeriod } from '@/store/insights/slice';
import FeaturePermissionName from '@/enums/feature-permission-name';
import { getIndexHistoryAction } from '@/store/data-sync-etl-info/action';
import QuickNavLinks from '@/components/ui/pages/dashboard/QuickNavLinks';
import CatalogSyncCard from '@/components/ui/pages/dashboard/CatalogSyncCard';
import DashboardSkeleton from '@/components/ui/pages/dashboard/DashboardSkeleton';
import PersonalizationCard from '@/components/ui/pages/dashboard/PersonalizationCard';
import SearchPerformanceCard from '@/components/ui/pages/dashboard/SearchPerformanceCard';
import CategoryPerformanceCard from '@/components/ui/pages/dashboard/CategoryPerformanceCard';
import DateRangeSelectorDropdown from '@/components/ui/common/custom-date-range-selector/Index';
import GoogleAnalyticsInsights from '@/components/ui/pages/dashboard/google-analytics-insights/Index';
import PersonalizationMarketingCard from '@/components/ui/pages/dashboard/PersonalizationMarketingCard';
import { Container, CardContainer, DateButton } from '@/components/ui/pages/dashboard/styles/PageContent.style';
import { useSelectedWebsite, useAppDispatch, useAppSelector, RootState, useFeaturePermissions, useUser, useFeeds, useTranslation } from '@/store';
import { getSearchPerformanceByDayAction, getPersonalizationPerformanceByDayAction, getCategoryPerformanceByDayAction, getGoogleAnalyticsInsightAction, setReportingDatesAction, getGoogleAnalyticsDailyRevenueAction, setDateUpdateAction } from '@/store/insights/action';

dayjs.extend(utc);

const PageContent = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const selectedWebsite = useSelectedWebsite();
    const { isLoading: isFeaturePermissionsLoading, featurePermissions } = useFeaturePermissions();
    const { isPersonalizationPerformanceByDayLoading, reportingDates, isGoogleAnalyticsInsightLoading, isGoogleAnalyticsDailyRevenueLoading } = useAppSelector((state: RootState) => state.insightsState);
    const { isLoadingIndexHistory } = useAppSelector((state: RootState) => state.dataSyncEtlInfoState);
    const currentUser = useUser();
    const firstFeed = useFeeds().firstFeed;
    const { isLoading: isFeedsLoading } = useAppSelector((state: RootState) => state.feedsState);

    const handleDateUpdate = (startDate: string, endDate: string, period: ReportingPeriod) => {
        appDispatch(setReportingDatesAction(startDate, endDate, period));
        appDispatch(setDateUpdateAction());
    };

    useEffect(() => {
        if (selectedWebsite?.siteId && firstFeed.id && !isFeaturePermissionsLoading) {
            const now = dayjs.utc();
            const endDate = now.format('YYYY-MM-DD');
            const startDate = now.subtract(30, 'day').format('YYYY-MM-DD');
            appDispatch(getSearchPerformanceByDayAction());
            appDispatch(getCategoryPerformanceByDayAction());
            appDispatch(getIndexHistoryAction(startDate, endDate));
            appDispatch(getGoogleAnalyticsInsightAction());
            appDispatch(getGoogleAnalyticsDailyRevenueAction());

            if (featurePermissions?.[FeaturePermissionName.PERSONALIZATION_GENERATOR]) {
                appDispatch(getPersonalizationPerformanceByDayAction());
            }
        }
    }, [appDispatch, selectedWebsite, featurePermissions, firstFeed, isFeaturePermissionsLoading]);

    return (
        <DashboardSkeleton
            loading={
                isFeedsLoading
                || isFeaturePermissionsLoading
                || (isPersonalizationPerformanceByDayLoading && featurePermissions?.[FeaturePermissionName.PERSONALIZATION_GENERATOR])
                || currentUser === null
                || isLoadingIndexHistory
                || isGoogleAnalyticsInsightLoading
                || isGoogleAnalyticsDailyRevenueLoading
            }
        >
            <Container>
                <DateButton>
                    <DateRangeSelectorDropdown
                        onUpdate={handleDateUpdate}
                        initialPeriod={reportingDates?.period}
                        initialStartDate={reportingDates?.startDate}
                        initialEndDate={reportingDates?.endDate}
                        customDateUpdateLabel={translations.dashboard!.customDateUpdateLabel}
                        customLastDateLabel={translations.dashboard!.customLastDateLabel}
                        customDateLabel={translations.dashboard!.customDateLabel}
                        customTextLabel={translations.dashboard!.customTextLabel}
                        startDateLabel={translations.dashboard!.startDateLabel}
                        endDateLabel={translations.dashboard!.endDateLabel}
                        dateErrorTextLabel={translations.dashboard!.dateErrorText}
                    />
                </DateButton>
                <QuickNavLinks />
                <GoogleAnalyticsInsights />
                <CardContainer>
                    <SearchPerformanceCard />
                    <CatalogSyncCard />
                    {featurePermissions[FeaturePermissionName.PERSONALIZATION_GENERATOR]
                        ? <PersonalizationCard />
                        : <PersonalizationMarketingCard />}
                    <CategoryPerformanceCard />
                </CardContainer>
            </Container>
        </DashboardSkeleton>
    );
};

export default PageContent;
