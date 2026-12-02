import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import { RootState, useAppSelector, useTranslation } from '@/store';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { Container, Header, DataList, ListHeader, Wrapper } from '@/components/ui/pages/visual-merchandising/campaigns/campaign-insights-hub/styles/ActiveCampaigns.style';

const ActiveCampaigns = () => {
    const { translations } = useTranslation();
    const { insightsHubCampaignCounts } = useAppSelector((state: RootState) => state.campaignsState);

    return (
        <Container>
            <Header>
                <span><Icons.Reviews /></span>
                <Typography>{translations.campaign!.campaignInsightsHubActiveCampaignsTitle}</Typography>
            </Header>
            <Wrapper>
                <Box sx={{ p: '8px' }}>
                    <ListHeader>
                        <Typography>{translations.campaign!.campaignInsightsHubIndefiniteCampaignTitle}</Typography>
                    </ListHeader>
                    <DataList>
                        <Typography>{translations.campaign!.campaignInsightsHubForeverTitle}</Typography>
                        <Typography>
                            {translations.campaign!.campaignInsightsHubCampaignCount.replace(
                                '__CAMPAIGN_COUNTS__',
                                `${insightsHubCampaignCounts.forever}`
                            )}
                        </Typography>
                    </DataList>
                </Box>
                <Box sx={{ p: '8px' }}>
                    <ListHeader>
                        <Typography>{translations.campaign!.campaignInsightsHubExpiredCampaignsTitle}</Typography>
                    </ListHeader>
                    <DataList>
                        <Typography>{translations.campaign!.campaignInsightsHubOver3MonthsTitle}</Typography>
                        <Typography>
                            {translations.campaign!.campaignInsightsHubCampaignCount.replace(
                                '__CAMPAIGN_COUNTS__',
                                `${insightsHubCampaignCounts.over3Months}`
                            )}
                        </Typography>
                    </DataList>
                    <DataList>
                        <Typography>{translations.campaign!.campaignInsightsHubOver1MonthTitle}</Typography>
                        <Typography>
                            {translations.campaign!.campaignInsightsHubCampaignCount.replace(
                                '__CAMPAIGN_COUNTS__',
                                `${insightsHubCampaignCounts.over1Month}`
                            )}
                        </Typography>
                    </DataList>
                </Box>
            </Wrapper>
        </Container>
    );
};

export default ActiveCampaigns;
