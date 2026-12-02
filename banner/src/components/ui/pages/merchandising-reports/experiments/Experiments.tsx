import React, { useState } from 'react';
import { getWindowItem } from '@/store/windowStore';
import Box from '@/components/ui/common/elements/layout/Box';
import { useAppSelector, RootState, useTranslation } from '@/store';
import Tab from '@/components/ui/common/elements/navigation/Tabs/Tab';
import Tabs from '@/components/ui/common/elements/navigation/Tabs/Index';
import TabPanel from '@/components/ui/common/elements/navigation/Tabs/TabPanel';
import PageContentLayout from '@/components/ui/common/page-content-layout/Index';
import EmptyList from '@/components/ui/pages/merchandising-reports/experiments/EmptyList';
import PageSkeleton, { skeletonType } from '@/components/ui/common/loader/page-skeleton/Index';
import ExperimentList from '@/components/ui/pages/merchandising-reports/experiments/ExperimentList';
import { PageContainer } from '@/components/ui/pages/merchandising-reports/experiments/styles/Experiments.style';

const Experiments = () => {
    const { translations } = useTranslation();
    const { reportingViewState } = useAppSelector((state: RootState) => state.reportingConfigState);
    const { experimentMapById, experiments } = useAppSelector((state: RootState) => state.experimentsState);
    const campaignsMap = getWindowItem('campaignsMap');
    const [activeTabIndex, setActiveTabIndex] = useState(0);
    const currentExperimentsIds = experiments?.filter(
        experimentId => campaignsMap?.[experimentMapById[experimentId].originalResourceId]
            && experimentMapById[experimentId].winner?.selectionStatus !== 'chosen'
    ) ?? [];
    const pastExperimentsIds = experiments?.filter(
        experimentId => campaignsMap?.[experimentMapById[experimentId].originalResourceId]
            && experimentMapById[experimentId].winner?.selectionStatus === 'chosen'
    ) ?? [];
    const currentExperiments = currentExperimentsIds?.map(e => experimentMapById[e]) ?? [];
    const pastExperiments = pastExperimentsIds?.map(e => experimentMapById[e]) ?? [];

    return (
        <PageContentLayout>
            <PageSkeleton loading={reportingViewState === 'CUSTOM_DATA_LOADER_VIEW'} type={skeletonType.EXPERIMENT_TABLE_SKELETON}>
                <PageContainer>
                    <Box>
                        <Tabs
                            value={activeTabIndex}
                            onChange={(_, newValue: number) => setActiveTabIndex(newValue)}
                            aria-label='campaigns tabs'
                        >
                            <Tab data-automationtestid='tab-menu-1' label={translations.experimentsReport!.currentCampaignsTabTitle} />
                            <Tab data-automationtestid='tab-menu-2' label={translations.experimentsReport!.pastCampaignsTabTitle} />
                        </Tabs>
                    </Box>
                    <TabPanel value={activeTabIndex} index={0}>
                        {currentExperiments.length === 0
                            ? <EmptyList type='CURRENT' />
                            : <ExperimentList experiments={currentExperiments} type='CURRENT' />
                        }
                    </TabPanel>
                    <TabPanel value={activeTabIndex} index={1}>
                        {pastExperiments.length === 0
                            ? <EmptyList type='PAST' />
                            : <ExperimentList experiments={pastExperiments} type='PAST' />
                        }
                    </TabPanel>
                </PageContainer>
            </PageSkeleton>
        </PageContentLayout>
    );
};

export default Experiments;
