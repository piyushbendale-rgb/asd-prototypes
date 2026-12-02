import React from 'react';
import { IndexStatus } from '@/enums/index-status';
import { FeedFormatType } from '@/enums/feed-format-type';
import { unserializePHPObj } from '@/utils/php-serialize';
import Progress from '@/components/ui/pages/data-sync/Progress';
import ErrorLogs from '@/components/ui/pages/data-sync/ErrorLogs';
import EmptyList from '@/components/ui/pages/data-sync/EmptyList';
import StaticAlertBar from '@/components/ui/common/static-alert-bar/Index';
import SyncHistoryList from '@/components/ui/pages/data-sync/SyncHistoryList';
import { RootState, useAppSelector, useFeeds, useTranslation } from '@/store';
import IndexingSchedule from '@/components/ui/pages/data-sync/IndexingSchedule';
import ContinueIndexingDialog from '@/components/ui/pages/data-sync/ContinueIndexingDialog';
import { Container, Title, TableHeader } from '@/components/ui/pages/data-sync/styles/SyncHistoryContent.style';

const SyncHistoryContent: React.FC = () => {
    const { firstFeed, dataSyncFeed } = useFeeds();
    const { indexHistory } = useAppSelector((state: RootState) => state.dataSyncEtlInfoState);
    const { translations } = useTranslation();

    let isDataSyncDisabled = false;
    const parsedConfig = firstFeed.formatConfig ? unserializePHPObj(firstFeed.formatConfig) : {};

    switch (firstFeed.format) {
        case FeedFormatType.SHOPIFY:
            if (!firstFeed.username && !firstFeed.password) {
                isDataSyncDisabled = true;
            }
            break;

        case FeedFormatType.BIG_COMMERCE:
            if (!firstFeed.username && !firstFeed.password && !firstFeed.url) {
                isDataSyncDisabled = true;
            }
            break;
        case FeedFormatType.ADOBE_COMMERCE:
            const { accessToken, accessTokenSecret, consumerKey, consumerSecret } = parsedConfig;
            if (!accessToken && !accessTokenSecret && !consumerKey && !consumerSecret) {
                isDataSyncDisabled = true;
            }
            break;

        case FeedFormatType.JSON:
        case FeedFormatType.CSV:
        case FeedFormatType.XML:
            if (!firstFeed.url) {
                isDataSyncDisabled = true;
            }
            break;

        default:
            break;
    }

    return (
        <>
            <Title>{translations.dataSync!.ProgressTitle}</Title>
            <Container>
                <IndexingSchedule />
                <Progress />
                {
                    (
                        (dataSyncFeed.indexErrorMessage || dataSyncFeed.indexHintMessage)
                        && [IndexStatus.REGEN_ERROR, IndexStatus.ERROR, IndexStatus.PAUSED].includes(dataSyncFeed.indexStatus)
                    )
                    && <ErrorLogs />
                }
                <ContinueIndexingDialog />
            </Container>
            <TableHeader>{translations.dataSync!.syncHistoryTitle}</TableHeader>
            {
                indexHistory.length > 0
                    ? <SyncHistoryList />
                    : <EmptyList />
            }
            <StaticAlertBar
                open={isDataSyncDisabled}
                message={translations.dataSync!.noDataSourceAlertError}
            />
        </>
    );
};

export default SyncHistoryContent;
