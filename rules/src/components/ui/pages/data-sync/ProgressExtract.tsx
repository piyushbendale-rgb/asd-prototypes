import Image from 'next/image';
import { formatElapsedTime } from '@/utils/date';
import { IndexStatus } from '@/enums/index-status';
import Icons from '@//components/ui/common/elements/Icons';
import Box from '@//components/ui/common/elements/layout/Box';
import DoneIcon from '@/assets/images/Data-Sync-Extract.svg';
import { DataSyncInfoStatus } from '@/enums/data-sync-info-status';
import SyncAnimatedGif from '@/assets/images/Sync-Extract-Animated.gif';
import Typography from '@//components/ui/common/elements/layout/Typography';
import { RootState, useAppSelector, useFeeds, useTranslation } from '@/store';
import { ProgressLinearProgress, StepContainer } from '@/components/ui/pages/data-sync/styles/ProgressExtract.style';

const ProgressExtract: React.FC = () => {
    const { dataSyncInfo } = useAppSelector((state: RootState) => state.dataSyncEtlInfoState);
    const { isSiteIndexedAlready, dataSyncFeed } = useFeeds();
    const { translations } = useTranslation();

    return (
        <StepContainer
            running={[DataSyncInfoStatus.PICKED, DataSyncInfoStatus.ACTIVE].includes(dataSyncInfo?.extract.status ?? DataSyncInfoStatus.PENDING)}
            completed={DataSyncInfoStatus.DONE === dataSyncInfo?.extract.status}
            error={DataSyncInfoStatus.ERROR === dataSyncInfo?.extract.status}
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
                dataSyncInfo?.extract.status === DataSyncInfoStatus.PENDING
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
                            dataSyncInfo?.extract.status === DataSyncInfoStatus.PENDING ? (
                            <Icons.AccessTimeOutlined />
                        ) : [DataSyncInfoStatus.PICKED, DataSyncInfoStatus.ACTIVE].includes(
                            dataSyncInfo?.extract.status ?? DataSyncInfoStatus.PENDING
                        ) ? (
                            <Image height={58} width={100} style={{ objectFit: 'contain' }} src={SyncAnimatedGif} alt="Extract" />
                        ) : dataSyncInfo?.extract.status === DataSyncInfoStatus.DONE ? (
                            <DoneIcon />
                        ) : dataSyncInfo?.extract.status === DataSyncInfoStatus.ERROR ? (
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
                <Typography>{translations.dataSync!.extractTitle}</Typography>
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
                            dataSyncInfo?.extract.status === DataSyncInfoStatus.PENDING
                        )
                            ? translations.dataSync!.extractWaitingStatus
                            : translations.dataSync![`extract-${dataSyncInfo?.extract.status}`]}

                    </span>

                    {dataSyncInfo?.extract.status === DataSyncInfoStatus.DONE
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
                            <span>{formatElapsedTime(dataSyncInfo?.extract?.runTime ?? null)}</span>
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
                            dataSyncInfo?.extract.status === DataSyncInfoStatus.PENDING
                            ? 0
                            : dataSyncInfo?.extract.status === DataSyncInfoStatus.ERROR
                                ? 50
                                : dataSyncInfo?.extract.status === DataSyncInfoStatus.DONE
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
                                dataSyncInfo?.extract.status ?? DataSyncInfoStatus.PENDING
                            )
                            ? 'indeterminate'
                            : 'determinate'
                    }
                    error={dataSyncInfo?.extract.status === DataSyncInfoStatus.ERROR}
                />
                <Icons.Circle />
            </Box>
        </StepContainer>
    );
};

export default ProgressExtract;
