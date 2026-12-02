import { useFeeds, useTranslation } from '@/store';
import Link from '@/components/ui/common/link/Index';
import Icons from '@/components/ui/common/elements/Icons';
import { IndexStatus as IndexStatusType } from '@/enums/index-status';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { Button } from '@/components/ui/application/top-nav/index-status/styles/Index.style';
import CircularProgress from '@/components/ui/common/elements/feedback/Progress/CircularProgress';

const IndexStatus = () => {
    const { translations } = useTranslation();
    const dataSyncFeed = useFeeds().dataSyncFeed;

    // TODO: Nethaji: Update the circular icon to match the animation from figma
    return (
        <Link href="/data-sync?tab=sync-history">
            <Button
                startIcon={
                    [
                        IndexStatusType.WAITING,
                        IndexStatusType.REGEN_WAITING,
                        IndexStatusType.REGEN_RUNNING,
                        IndexStatusType.REGEN_DONE,
                        IndexStatusType.PARSER_WAITING,
                        IndexStatusType.PARSER_RUNNING,
                        IndexStatusType.CS_IMPORT_WAITING,
                        IndexStatusType.CS_IMPORT_PENDING,
                        IndexStatusType.CS_EXPORT_WAITING,
                        IndexStatusType.CS_EXPORT_PENDING,
                        IndexStatusType.INDEX_RETRY,
                        IndexStatusType.SKIP_VERSIONER,
                        IndexStatusType.CANCELLED,
                        IndexStatusType.RUNNING,
                    ].includes(dataSyncFeed?.indexStatus ?? IndexStatusType.DONE)
                        ? <CircularProgress size="15px" color="inherit" />
                        : [IndexStatusType.ERROR, IndexStatusType.REGEN_ERROR, IndexStatusType.PAUSED].includes(dataSyncFeed?.indexStatus ?? IndexStatusType.DONE)
                            ? <Icons.WarningAmberOutlined />
                            : <Icons.DownloadingOutlined />
                }
                data-automationtestid="header-link-indexStatus"
                indexStatus={dataSyncFeed?.indexStatus ?? IndexStatusType.DONE}
            >
                <Typography>
                    {translations.topNavigation!.indexStatus}
                </Typography>
            </Button>
        </Link>
    );
};

export default IndexStatus;
