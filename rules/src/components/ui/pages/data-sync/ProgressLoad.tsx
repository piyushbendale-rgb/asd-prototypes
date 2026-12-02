import { formatElapsedTime } from '@/utils/date';
import { IndexStatus } from '@/enums/index-status';
import DoneIcon from '@/assets/images/Data-Sync-Load.svg';
import Icons from '@//components/ui/common/elements/Icons';
import Box from '@//components/ui/common/elements/layout/Box';
import { DataSyncInfoStatus } from '@/enums/data-sync-info-status';
import Typography from '@//components/ui/common/elements/layout/Typography';
import { RootState, useAppSelector, useFeeds, useTranslation } from '@/store';
import CircularProgress from '@/components/ui/common/elements/feedback/Progress/CircularProgress';
import { ProgressLinearProgress, StepContainer } from '@/components/ui/pages/data-sync/styles/ProgressLoad.style';

const ProgressLoad: React.FC = () => {
    const { isSiteIndexedAlready, dataSyncFeed } = useFeeds();
    const { dataSyncInfo } = useAppSelector((state: RootState) => state.dataSyncEtlInfoState);
    const { translations } = useTranslation();

    return (
        <StepContainer
            running={[DataSyncInfoStatus.PICKED, DataSyncInfoStatus.ACTIVE].includes(dataSyncInfo?.load.status ?? DataSyncInfoStatus.PENDING)}
            completed={dataSyncInfo?.load.status === DataSyncInfoStatus.DONE}
            error={dataSyncInfo?.load.status === DataSyncInfoStatus.ERROR}
            paused={IndexStatus.PAUSED === dataSyncFeed.indexStatus}
            waiting={
                [
                    IndexStatus.WAITING,
                    IndexStatus.REGEN_WAITING,
                    IndexStatus.REGEN_DONE,
                    IndexStatus.SKIP_VERSIONER,
                    IndexStatus.CS_IMPORT_WAITING,
                    IndexStatus.CS_IMPORT_PENDING,
                    IndexStatus.CS_EXPORT_WAITING,
                    IndexStatus.CS_EXPORT_PENDING,
                ].includes(dataSyncFeed.indexStatus) ||
                dataSyncInfo?.load.status === DataSyncInfoStatus.PENDING
            }
        >
            {/* Main Icon Status
               1. Waiting
               2. Active
               3. Done
               4. Error
               5. Paused
            */}
            {/* For Existing Feeds */}
            {!isSiteIndexedAlready && (
                <>
                    {
                        !dataSyncInfo
                            ? <Icons.BuildOutlined />
                            : [
                                IndexStatus.WAITING,
                                IndexStatus.REGEN_WAITING,
                                IndexStatus.REGEN_DONE,
                                IndexStatus.SKIP_VERSIONER,
                                IndexStatus.CS_IMPORT_WAITING,
                                IndexStatus.CS_IMPORT_PENDING,
                                IndexStatus.CS_EXPORT_WAITING,
                                IndexStatus.CS_EXPORT_PENDING,
                                IndexStatus.PAUSED
                            ].includes(dataSyncFeed.indexStatus) ||
                                dataSyncInfo?.load.status === DataSyncInfoStatus.PENDING ? (
                                <Icons.AccessTimeOutlined />
                            ) : [DataSyncInfoStatus.PICKED, DataSyncInfoStatus.ACTIVE].includes(
                                dataSyncInfo?.load.status ?? DataSyncInfoStatus.PENDING
                            ) ? (
                                <CircularProgress size="59px" />
                            ) : dataSyncInfo?.load.status === DataSyncInfoStatus.DONE ? (
                                <DoneIcon />
                            ) : dataSyncInfo?.load.status === DataSyncInfoStatus.ERROR ? (
                                <Icons.WarningAmberOutlined />
                            ) : null
                    }
                </>
            )}

            {/* For New Feeds */}
            {(isSiteIndexedAlready) && (
                <>
                    <Icons.BuildOutlined />
                </>
            )}

            {/* Information Section 
                 1. Message
                 2. Time
           */}
            <Box>
                <Typography>{translations.dataSync!.loadTitle}</Typography>
                <Typography>
                    <span>
                        {
                            IndexStatus.PAUSED === dataSyncFeed.indexStatus
                                ? translations.dataSync!['load-PAUSED']
                                : (
                                    !dataSyncInfo || [
                                        IndexStatus.WAITING,
                                        IndexStatus.REGEN_WAITING,
                                        IndexStatus.REGEN_DONE,
                                        IndexStatus.SKIP_VERSIONER,
                                        IndexStatus.CS_IMPORT_WAITING,
                                        IndexStatus.CS_IMPORT_PENDING,
                                        IndexStatus.CS_EXPORT_WAITING,
                                        IndexStatus.CS_EXPORT_PENDING,
                                    ].includes(dataSyncFeed.indexStatus) ||
                                    dataSyncInfo?.load.status === DataSyncInfoStatus.PENDING
                                )
                                    ? translations.dataSync!.loadWaitingStatus
                                    : translations.dataSync![`load-${dataSyncInfo?.load.status}`]
                        }
                    </span>

                    {dataSyncInfo?.load.status === DataSyncInfoStatus.DONE
                        && ![
                            IndexStatus.WAITING,
                            IndexStatus.REGEN_WAITING,
                            IndexStatus.REGEN_DONE,
                            IndexStatus.SKIP_VERSIONER,
                            IndexStatus.CS_IMPORT_WAITING,
                            IndexStatus.CS_IMPORT_PENDING,
                            IndexStatus.CS_EXPORT_WAITING,
                            IndexStatus.CS_EXPORT_PENDING,
                            IndexStatus.PAUSED
                        ].includes(dataSyncFeed.indexStatus)
                        && (
                            <span>{formatElapsedTime(dataSyncInfo?.load?.runTime ?? null)}</span>
                        )}
                </Typography>
            </Box>

            {/* Progress Bar Section */}
            <Box>
                <ProgressLinearProgress
                    value={
                        IndexStatus.PAUSED === dataSyncFeed.indexStatus
                            ? 50
                            : [
                                IndexStatus.WAITING,
                                IndexStatus.REGEN_WAITING,
                                IndexStatus.REGEN_DONE,
                                IndexStatus.SKIP_VERSIONER,
                                IndexStatus.CS_IMPORT_WAITING,
                                IndexStatus.CS_IMPORT_PENDING,
                                IndexStatus.CS_EXPORT_WAITING,
                                IndexStatus.CS_EXPORT_PENDING,
                            ].includes(dataSyncFeed.indexStatus)
                                || dataSyncInfo?.load.status === DataSyncInfoStatus.PENDING
                                ? 0
                                : dataSyncInfo?.load.status === DataSyncInfoStatus.ERROR
                                    ? 50
                                    : dataSyncInfo?.load.status === DataSyncInfoStatus.DONE
                                        ? 100
                                        : 0
                    }
                    variant={
                         ![
                            IndexStatus.WAITING,
                            IndexStatus.REGEN_WAITING,
                            IndexStatus.REGEN_DONE,
                            IndexStatus.SKIP_VERSIONER,
                            IndexStatus.CS_IMPORT_WAITING,
                            IndexStatus.CS_IMPORT_PENDING,
                            IndexStatus.CS_EXPORT_WAITING,
                            IndexStatus.CS_EXPORT_PENDING,
                        ].includes(dataSyncFeed.indexStatus)
                            && [DataSyncInfoStatus.PICKED, DataSyncInfoStatus.ACTIVE].includes(
                            dataSyncInfo?.load.status ?? DataSyncInfoStatus.PENDING
                        )
                            ? 'indeterminate'
                            : 'determinate'
                    }
                    error={dataSyncInfo?.load.status === DataSyncInfoStatus.ERROR}
                    paused={IndexStatus.PAUSED === dataSyncFeed.indexStatus}
                />
            </Box>
        </StepContainer>
    );
};

export default ProgressLoad;
