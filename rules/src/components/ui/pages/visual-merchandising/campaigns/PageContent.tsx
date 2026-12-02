import React, { useEffect } from 'react';
import { CampaignType } from '@/enums/campaigns-type';
import useUrlQueryUpdate from '@/hooks/useUrlQueryUpdate';
import { useLDClient } from 'launchdarkly-react-client-sdk';
import { FeatureFlagName } from '@/enums/feature-flag-name';
import Box from '@/components/ui/common/elements/layout/Box';
import { getInsightsHubByDayAction } from '@/store/insights/action';
import { setActiveTabAction } from '@/store/campaign-folders/action';
import Tab from '@/components/ui/common/elements/navigation/Tabs/Tab';
import { initializeCampaignDataAction } from '@/store/campaigns/action';
import Tabs from '@/components/ui/common/elements/navigation/Tabs/Index';
import TabPanel from '@/components/ui/common/elements/navigation/Tabs/TabPanel';
import PageContentLayout from '@/components/ui/common/page-content-layout/Index';
import CampaignEditor from '@/components/ui/pages/visual-merchandising/campaign-editor/Index';
import CampaignContent from '@/components/ui/pages/visual-merchandising/campaigns/CampaignContent';
import CampaignSkeleton from '@/components/ui/pages/visual-merchandising/campaigns/CampaignSkeleton';
import { useAppDispatch, useAppSelector, RootState, useSelectedWebsite, useTranslation } from '@/store';
import CampaignFolders from '@/components/ui/pages/visual-merchandising/campaigns/campaign-folders/Index';
import CampaignInsightsHub from '@/components/ui/pages/visual-merchandising/campaigns/campaign-insights-hub/Index';
import { TabWrapper, ContentWrapper } from '@/components/ui/pages/visual-merchandising/campaigns/styles/PageContent.style';

const PageContent = () => {
    const ldClient = useLDClient();
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const selectedWebsite = useSelectedWebsite();
    const isInsightsHubEnabled = ldClient?.variation(FeatureFlagName.FEATURE_FLAG_INSIGHTS_HUB_ENABLED, false);
    const { isLoading, globalCampaigns, targetedCampaigns, campaigns } = useAppSelector((state: RootState) => state.campaignsState);
    const { activeTab, campaignFolders, currentCampaignFolder } = useAppSelector((state: RootState) => state.campaignFoldersState);
    const { isInsightsHubByDayLoading } = useAppSelector((state: RootState) => state.insightsState);

    useUrlQueryUpdate();

    useEffect(() => {
        if (selectedWebsite.siteId) {
            appDispatch(initializeCampaignDataAction());
            appDispatch(setActiveTabAction());
        }
    }, [appDispatch, selectedWebsite]);

    // Effect 2: fires only when campaigns become available, without re-triggering effect 1
    useEffect(() => {
        if (selectedWebsite.siteId && isInsightsHubEnabled && campaigns?.length) {
            appDispatch(getInsightsHubByDayAction());
        }
    }, [appDispatch, selectedWebsite, isInsightsHubEnabled, campaigns]);

    return (
        <PageContentLayout>
            <CampaignSkeleton loading={isLoading || (isInsightsHubEnabled && isInsightsHubByDayLoading)}>
                {isInsightsHubEnabled && <CampaignInsightsHub />}
                <ContentWrapper>
                    <TabWrapper>
                        <Box>
                            <Tabs value={activeTab} aria-label="campaigns tabs">
                                <Tab
                                    data-automationtestid='tab-menu-1'
                                    label={`${translations.campaign!.globalCampaignTabLabel} (${globalCampaigns.length})`}
                                    onClick={() => appDispatch(setActiveTabAction(0))}
                                />
                                <Tab
                                    data-automationtestid='tab-menu-2'
                                    label={`${translations.campaign!.targetedCampaignsTabLabel} (${targetedCampaigns.length})`}
                                    onClick={() => appDispatch(setActiveTabAction(1))}
                                />
                            </Tabs>
                        </Box>
                        {activeTab === 1 && <CampaignFolders />}
                    </TabWrapper>
                    <TabPanel value={activeTab} index={0}>
                        <CampaignContent
                            campaignType={CampaignType.GLOBAL_CAMPAIGNS}
                            label={translations.campaign!.globalCampaignTabLabel} />
                    </TabPanel>
                    <TabPanel value={activeTab} index={1}>
                        <CampaignContent
                            campaignType={
                                currentCampaignFolder
                                    ? CampaignType.FOLDER_CAMPAIGNS
                                    : CampaignType.TARGETED_CAMPAIGNS
                            }
                            label={
                                campaignFolders?.get(currentCampaignFolder?.id ?? 0)?.name
                                || translations.campaign!.targetedCampaignsTabLabel
                            }
                        />
                    </TabPanel>
                </ContentWrapper>
            </CampaignSkeleton>
            <CampaignEditor />
        </PageContentLayout>
    );
};

export default PageContent;
