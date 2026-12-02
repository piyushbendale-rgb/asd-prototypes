import Image from 'next/image';
import { formatElapsedTime } from '@/utils/date';
import { IndexStatus } from '@/enums/index-status';
import Icons from '@//components/ui/common/elements/Icons';
import Box from '@//components/ui/common/elements/layout/Box';
import { DataSyncInfoStatus } from '@/enums/data-sync-info-status';
import DoneIcon from '@/assets/images/Data-Sync-Transform.svg';
import SyncAnimatedGif from '@/assets/images/Sync-Transform-Animated.gif';
import Typography from '@//components/ui/common/elements/layout/Typography';
import { RootState, useAppSelector, useFeeds, useTranslation } from '@/store';
import { ProgressLinearProgress, StepContainer } from '@/components/ui/pages/data-sync/styles/ProgressTransform.style';

const ProgressTransform: React.FC = () => {
    const { dataSyncInfo } = useAppSelector((state: RootState) => state.dataSyncEtlInfoState);
    const { isSiteIndexedAlready, dataSyncFeed } = useFeeds();
    const { translations } = useTranslation();

    return (
        <StepContainer
            running={[DataSyncInfoStatus.PICKED, DataSyncInfoStatus.ACTIVE].includes(dataSyncInfo?.transform.status ?? DataSyncInfoStatus.PENDING)}
            completed={dataSyncInfo?.transform.status === DataSyncInfoStatus.DONE}
            error={dataSyncInfo?.transform.status === DataSyncInfoStatus.ERROR}
            noDataSyncInfoAvailable={!dataSyncInfo}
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
                ].includes(dataSyncFeed.indexStatus)
                || dataSyncInfo?.transform.status === DataSyncInfoStatus.PENDING
            }
        >
            {/* Main Icon Status
                1. Waiting
                2. Active
                3. Done
                4. Error
            */}
            {/* For Existing Feeds */}
            {!isSiteIndexedAlready && (
                <>
                    {!dataSyncInfo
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
                        ].includes(dataSyncFeed.indexStatus) ||
                            dataSyncInfo?.transform.status === DataSyncInfoStatus.PENDING ? (
                            <Icons.AccessTimeOutlined />
                        ) : [DataSyncInfoStatus.PICKED, DataSyncInfoStatus.ACTIVE].includes(
                            dataSyncInfo?.transform.status ?? DataSyncInfoStatus.PENDING
                        ) ? (
                            <Image height={59} width={103} style={{ objectFit: 'cover' }} src={SyncAnimatedGif} alt="Extract" />
                        ) : dataSyncInfo?.transform.status === DataSyncInfoStatus.DONE ? (
                            <DoneIcon />
                        ) : dataSyncInfo?.transform.status === DataSyncInfoStatus.ERROR ? (
                            <Icons.WarningAmberOutlined />
                        ) : null}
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
                <Typography>{translations.dataSync!.transformTitle}</Typography>
                <Typography>
                    <span>
                        {(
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
                            dataSyncInfo?.transform.status === DataSyncInfoStatus.PENDING
                        )
                            ? translations.dataSync!.transformWaitingStatus
                            : translations.dataSync![`transform-${dataSyncInfo?.transform.status}`]
                        }
                    </span>

                    {dataSyncInfo?.transform.status === DataSyncInfoStatus.DONE
                        && ![
                            IndexStatus.WAITING,
                            IndexStatus.REGEN_WAITING,
                            IndexStatus.REGEN_DONE,
                            IndexStatus.SKIP_VERSIONER,
                            IndexStatus.CS_IMPORT_WAITING,
                            IndexStatus.CS_IMPORT_PENDING,
                            IndexStatus.CS_EXPORT_WAITING,
                            IndexStatus.CS_EXPORT_PENDING,
                        ].includes(dataSyncFeed.indexStatus)
                        && (
                            <span>{formatElapsedTime(dataSyncInfo?.transform?.runTime ?? null)}</span>
                        )}
                </Typography>
            </Box>
            {/* Progress Bar Section */}
            <Box>
                <ProgressLinearProgress
                    value={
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
                            dataSyncInfo?.transform.status === DataSyncInfoStatus.PENDING
                            ? 0
                            : dataSyncInfo?.transform.status === DataSyncInfoStatus.ERROR
                                ? 50
                                : dataSyncInfo?.transform.status === DataSyncInfoStatus.DONE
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
                                dataSyncInfo?.transform.status ?? DataSyncInfoStatus.PENDING
                            )
                            ? 'indeterminate'
                            : 'determinate'
                    }
                    error={dataSyncInfo?.transform.status === DataSyncInfoStatus.ERROR}
                />
                <Icons.Circle />
            </Box>
        </StepContainer>
    );
};

export default ProgressTransform;
