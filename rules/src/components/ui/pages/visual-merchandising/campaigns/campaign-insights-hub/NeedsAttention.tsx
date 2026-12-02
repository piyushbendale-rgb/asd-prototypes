import { useRouter } from 'next/router';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import Typography from '@/components/ui/common/elements/layout/Typography';
import EllipsisTooltip from '@/components/ui/common/ellipsis-tooltip/Index';
import { setCampaignEditorDialogAction } from '@/store/campaign-editor/action';
import { RootState, useAppSelector, useSelectedWebsite, useTranslation, useAppDispatch } from '@/store';
import { Container, Header, DataList, ListHeader, TitleLink, NoData } from '@/components/ui/pages/visual-merchandising/campaigns/campaign-insights-hub/styles/NeedsAttention.style';

const NeedsAttention = () => {
    const router = useRouter();
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const selectedWebsite = useSelectedWebsite();
    const { insightsHubByDay } = useAppSelector((state: RootState) => state.insightsState);

    return (
        <Container>
            <Header>
                <span><Icons.TrendingDown /></span>
                <Typography>{translations.campaign!.campaignInsightsHubNeedsAttentionTitle}</Typography>
            </Header>
            <Box sx={{ p: '8px' }}>
                {insightsHubByDay?.needsAttention?.length ? (
                    <>
                        <ListHeader>
                            <Typography>{translations.campaign!.campaignInsightsHubCampaignTitle}</Typography>
                            <Typography>{translations.campaign!.campaignInsightsHubViewsTitle}</Typography>
                            <Typography>{translations.campaign!.campaignInsightsHubClicksTitle}</Typography>
                            <Typography>{translations.campaign!.campaignInsightsHubRevenueTitle}</Typography>
                        </ListHeader>

                        {insightsHubByDay.needsAttention.map(insightsCampaign => (
                            <DataList key={insightsCampaign.campaignId}>
                                <Typography>
                                    <TitleLink
                                        onClick={async () => {
                                            await router.push(
                                                `/visual-merchandising/campaigns?edit=${insightsCampaign.campaignId}&tool-menu=campaign`,
                                                undefined,
                                                { shallow: true }
                                            );
                                            appDispatch(setCampaignEditorDialogAction({ type: 'OPEN_EDITOR_DIALOG' }));
                                        }}
                                    >
                                        <EllipsisTooltip>
                                            {insightsCampaign.title}
                                        </EllipsisTooltip>
                                    </TitleLink>
                                </Typography>
                                <Typography>{insightsCampaign.views.toLocaleString()}</Typography>
                                <Typography>{insightsCampaign.clicks}</Typography>
                                <Typography>
                                    {(selectedWebsite?.currencyCode ?? insightsHubByDay?.currency ?? 'USD')} {Math.round(insightsCampaign.revenue)}
                                </Typography>
                            </DataList>
                        ))}
                    </>
                ) : (
                    <NoData>
                        {translations.campaign!.campaignInsightsHubNoDataText}
                    </NoData>
                )}
            </Box>
        </Container>
    );
};

export default NeedsAttention;
