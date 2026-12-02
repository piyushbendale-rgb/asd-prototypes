import { IndexStatus } from '@/enums/index-status';
import Icons from '@/components/ui/common/elements/Icons';
import { DataSyncInfoStatus } from '@/enums/data-sync-info-status';
import { RootState, useAppSelector, useFeeds, useTranslation } from '@/store';
import { Container, ErrorHeader } from '@/components/ui/pages/data-sync/styles/ErrorLogsUser.style';

const ErrorLogsUser: React.FC = () => {
    const { dataSyncFeed } = useFeeds();
    const { dataSyncInfo } = useAppSelector((state: RootState) => state.dataSyncEtlInfoState);
    const { translations } = useTranslation();

    return (
        <Container>
            <ErrorHeader paused={IndexStatus.PAUSED === dataSyncFeed.indexStatus}>
                {
                    IndexStatus.PAUSED === dataSyncFeed.indexStatus
                        ? translations.dataSync!.pausedError
                        : translations.dataSync!.errorDuring.replace('__step__',
                            dataSyncInfo?.extract.status === DataSyncInfoStatus.ERROR
                                ? translations.dataSync!.extractTitle
                                : dataSyncInfo?.transform.status === DataSyncInfoStatus.ERROR
                                    ? translations.dataSync!.transformTitle
                                    : translations.dataSync!.loadTitle
                        )

                }
                {
                    IndexStatus.PAUSED === dataSyncFeed.indexStatus
                        ? <Icons.WarningAmberOutlined />
                        : <Icons.ErrorOutlineOutlined />
                }
            </ErrorHeader>

            {dataSyncFeed.indexErrorMessage && <p>{dataSyncFeed.indexErrorMessage}</p>}
        </Container >
    );
};

export default ErrorLogsUser;
