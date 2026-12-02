import dayjs from 'dayjs';
import { useEffect } from 'react';
import { useRouter } from 'next/router';
import { isEmpty } from '@/utils/object';
import { PollingKeys } from '@/enums/polling-keys';
import useUrlQueryUpdate from '@/hooks/useUrlQueryUpdate';
import { resumePolling, stopPolling } from '@/utils/polling';
import Box from '@/components/ui/common/elements/layout/Box';
import Tab from '@/components/ui/common/elements/navigation/Tabs/Tab';
import Tabs from '@/components/ui/common/elements/navigation/Tabs/Index';
import { SetIfAtDataSyncPageAction } from '@/store/feeds/data-sync-action';
import TabPanel from '@/components/ui/common/elements/navigation/Tabs/TabPanel';
import PageContentLayout from '@/components/ui/common/page-content-layout/Index';
import SyncHistoryContent from '@/components/ui/pages/data-sync/SyncHistoryContent';
import { PageContainer } from '@/components/ui/pages/data-sync/styles/PageContent.style';
import CopiedCampaignsContent from '@/components/ui/pages/data-sync/CopiedCampaignsContent';
import PageSkeleton, { skeletonType } from '@/components/ui/common/loader/page-skeleton/Index';
import { RootState, useAppDispatch, useAppSelector, useFeeds, useSelectedWebsite, useTranslation } from '@/store';
import { getDataSyncInfoAction, getIndexHistoryAction, pollValidateIndexabilityStatusAction, setDataSyncActiveTabIndexAction } from '@/store/data-sync-etl-info/action';

const PageContent: React.FC = () => {
    const router = useRouter();
    const { firstFeed } = useFeeds();
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const selectedWebsite = useSelectedWebsite();
    const { dataSyncInfo, dataSyncActiveTabIndex } = useAppSelector((state: RootState) => state.dataSyncEtlInfoState);

    useUrlQueryUpdate();

    useEffect(() => {
        appDispatch(SetIfAtDataSyncPageAction(router.pathname === '/data-sync'));
        return () => {
            appDispatch(SetIfAtDataSyncPageAction(false));
        };
    }, [appDispatch, router.pathname]);

    useEffect(() => {
        if (selectedWebsite.siteId && firstFeed.id) {
            const endDate = dayjs().format('YYYY-MM-DD');
            const startDate = dayjs().subtract(30, 'day').format('YYYY-MM-DD');
            appDispatch(getIndexHistoryAction(startDate, endDate));
            appDispatch(getDataSyncInfoAction(firstFeed.id));
            appDispatch(setDataSyncActiveTabIndexAction());
            appDispatch(pollValidateIndexabilityStatusAction());
            resumePolling(PollingKeys.DATA_SYNC_STATUS);
        }
    }, [appDispatch, selectedWebsite, firstFeed.id]);

    useEffect(() => {
        return () => {
            stopPolling(PollingKeys.VALIDATE_INDEXABILITY_STATUS);
        };
    }, []);

    const handleChange = (event: React.SyntheticEvent, newValue: number) => {
        appDispatch(setDataSyncActiveTabIndexAction(newValue));
    };

    return (
        <PageContentLayout>
            <PageSkeleton loading={isEmpty(firstFeed) && !dataSyncInfo} type={skeletonType.MARKETING_PAGE_SKELETON}>
                <PageContainer>
                    <Box>
                        <Tabs value={dataSyncActiveTabIndex} onChange={handleChange} >
                            <Tab label={translations.dataSync!.syncHistoryTabLabel} />
                            <Tab label={translations.dataSync!.copiedCampaignsTabLabel} />
                        </Tabs>
                    </Box>
                    <TabPanel value={dataSyncActiveTabIndex} index={0}>
                        <SyncHistoryContent />
                    </TabPanel>
                    <TabPanel value={dataSyncActiveTabIndex} index={1}>
                        <CopiedCampaignsContent />
                    </TabPanel>
                </PageContainer>
            </PageSkeleton>
        </PageContentLayout>
    );
};

export default PageContent;
