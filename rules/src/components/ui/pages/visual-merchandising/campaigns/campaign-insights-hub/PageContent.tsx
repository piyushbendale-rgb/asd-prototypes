import { ReportingPeriod } from '@/store/insights/slice';
import Icons from '@/components/ui/common/elements/Icons';
import CustomCircleLoader from '@/components/ui/common/custom-circle-loader/Index';
import { RootState, useAppDispatch, useTranslation, useAppSelector } from '@/store';
import DateRangeSelectorDropdown from '@/components/ui/common/custom-date-range-selector/Index';
import { setInsightsHubDatesAction, setInsightsHubDateUpdateAction } from '@/store/insights/action';
import TopPerformers from '@/components/ui/pages/visual-merchandising/campaigns/campaign-insights-hub/TopPerformers';
import NeedsAttention from '@/components/ui/pages/visual-merchandising/campaigns/campaign-insights-hub/NeedsAttention';
import ActiveCampaigns from '@/components/ui/pages/visual-merchandising/campaigns/campaign-insights-hub/ActiveCampaigns';
import { Container, Header, Title, IconWrapper, DateButton, SectionWrapper, Link } from '@/components/ui/pages/visual-merchandising/campaigns/campaign-insights-hub/styles/PageContent.style';

const PageContent = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const { isInsightsHubDateRangeLoading, insightsHubDates } = useAppSelector((state: RootState) => state.insightsState);

    const handleDateUpdate = (startDate: string, endDate: string, period: ReportingPeriod) => {
        appDispatch(setInsightsHubDatesAction(startDate, endDate, period));
        appDispatch(setInsightsHubDateUpdateAction());
    };

    return (
        <Container>
            <Header>
                <Title>
                    {translations.campaign!.campaignInsightsHubTitle}
                </Title>
                <IconWrapper>
                    <DateButton>
                        <DateRangeSelectorDropdown
                            onUpdate={handleDateUpdate}
                            initialPeriod={insightsHubDates?.period}
                            initialStartDate={insightsHubDates?.startDate}
                            initialEndDate={insightsHubDates?.endDate}
                            customDateUpdateLabel={translations.campaign!.customDateUpdateLabel}
                            customLastDateLabel={translations.campaign!.customLastDateLabel}
                            customDateLabel={translations.campaign!.customDateLabel}
                            customTextLabel={translations.campaign!.customTextLabel}
                            startDateLabel={translations.campaign!.startDateLabel}
                            endDateLabel={translations.campaign!.endDateLabel}
                            dateErrorTextLabel={translations.campaign!.dateErrorText}
                        />
                    </DateButton>
                    <Link href='/merchandising-reports/campaigns' target='_blank'>
                        <Icons.OpenInNew />
                    </Link>
                </IconWrapper>
            </Header>
            <SectionWrapper>
                <CustomCircleLoader isLoading={isInsightsHubDateRangeLoading} />
                <TopPerformers />
                <NeedsAttention />
                <ActiveCampaigns />
            </SectionWrapper>
        </Container>
    );
};

export default PageContent;
