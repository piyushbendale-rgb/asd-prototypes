import dayjs from 'dayjs';
import Image from 'next/image';
import utc from 'dayjs/plugin/utc';
import { useRouter } from 'next/router';
import timezone from 'dayjs/plugin/timezone';
import { IndexStatus } from '@/enums/index-status';
import { FeedFormatType } from '@/enums/feed-format-type';
import Box from '@/components/ui/common/elements/layout/Box';
import ActionButton from '@/components/ui/common/action-button/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { RootState, useAppSelector, useTranslation, useUser } from '@/store';
import MenuAction from '@/components/ui/pages/data-connectors/data-sources/ConnectorListMenuAction';
import { Connectors, StatusChip } from '@/components/ui/pages/data-connectors/data-sources/style/ConnectorListItem.style';
import { dataSyncIntervalOptions, feedFormatFeedTypes, dataSources } from '@/components/ui/pages/data-connectors/data-sources/constants';

dayjs.extend(utc);
dayjs.extend(timezone);

const ConnectorListItem = () => {
    const router = useRouter();
    const { firstFeed, dataSyncFeed } = useAppSelector((state: RootState) => state.feedsState);
    const { activeIndexHistory } = useAppSelector((state: RootState) => state.dataSyncEtlInfoState);
    const { translations } = useTranslation();
    const currentUser = useUser();
    const currentDataSource = dataSources.find(s => s.value === firstFeed.format);
    const handleEditAction = () => {
        router.push(`${currentDataSource?.path}`);
    };

    return (
        <Connectors key={firstFeed.id}>
            <Box>
                <Box
                    onClick={handleEditAction}
                    style={{ cursor: 'pointer' }}
                >
                    <Image
                        src={feedFormatFeedTypes[firstFeed.format as FeedFormatType]}
                        alt={translations.dataSources![`dataSources-option-${firstFeed.format}`]}
                    />
                </Box>
                <Box sx={{ minWidth: '150px' }}>
                    <Typography>
                        <ActionButton
                            onClick={handleEditAction}
                        >
                            {translations.dataSources![`dataSources-option-${firstFeed.format}`]}
                        </ActionButton>
                    </Typography>
                    <Typography>{translations.dataSources!.dataSourceOptionShopifyListType}</Typography>
                </Box>
                <Box>
                    <Typography>{translations.dataSources!.dataSourceOptionShopifyListStatus}</Typography>
                    <StatusChip
                        color={
                            (dataSyncFeed.indexStatus === null || dataSyncFeed.indexStatus === '')
                                ? 'info'
                                : [IndexStatus.ERROR, IndexStatus.REGEN_ERROR].includes(dataSyncFeed?.indexStatus)
                                    ? 'error'
                                    : dataSyncFeed.indexStatus === IndexStatus.DONE
                                        ? 'success'
                                        : 'warning'
                        }
                        label={
                            (dataSyncFeed.indexStatus === null || dataSyncFeed.indexStatus === '')
                                ? translations.dataSources!.shopifyNotSynced
                                : [IndexStatus.ERROR, IndexStatus.REGEN_ERROR].includes(dataSyncFeed?.indexStatus)
                                    ? translations.dataSources!.shopifyError
                                    : dataSyncFeed.indexStatus === IndexStatus.DONE
                                        ? translations.dataSources!.shopifySynced
                                        : dataSyncFeed.indexStatus === IndexStatus.PAUSED
                                            ? translations.dataSources!.shopifyPaused
                                            : translations.dataSources!.shopifySyncing
                        }
                        size='small'
                    />
                </Box>
                <Box>
                    <Typography>{translations.dataSources!.dataSourceOptionShopifyListFeedType}</Typography>
                    <Typography>{firstFeed.name ? translations.shopify?.[`feedType-${firstFeed.name}`] : '-'}</Typography>
                </Box>
                <Box>
                    <Typography>{translations.dataSources!.dataSourceOptionShopifyListLastSync}</Typography>
                    <Typography>
                        {dataSyncFeed.lastIndexed
                            ? currentUser?.timezoneIdentifier
                                ? dayjs
                                    .utc(dataSyncFeed.lastIndexed)
                                    .tz(currentUser.timezoneIdentifier)
                                    .format('M/D/YYYY [at] h:mm A')
                                : translations.dataSources!.noTimeZoneSet
                            : '-'}
                    </Typography>
                </Box>
                <Box>
                    <Typography>{translations.dataSources!.dataSourceOptionShopifyListProductSync}</Typography>
                    <Typography>{activeIndexHistory?.indexRecordCount ? Number(activeIndexHistory?.indexRecordCount).toLocaleString() : '-'}</Typography>
                </Box>
                <Box>
                    <Typography>{translations.dataSources!.dataSourceOptionShopifyListSyncInterval}</Typography>
                    <Typography>{firstFeed.updateIntervalMinutes ? dataSyncIntervalOptions[firstFeed.updateIntervalMinutes] : '-'}</Typography>
                </Box>
            </Box>
            <Box>
                <MenuAction />
            </Box>
        </Connectors>
    );
};

export default ConnectorListItem;
