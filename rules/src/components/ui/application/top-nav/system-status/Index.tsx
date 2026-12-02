import { useTranslation } from '@/store';
import Link from '@/components/ui/common/link/Index';
import Icons from '@/components/ui/common/elements/Icons';
import Button from '@/components/ui/common/elements/input/Button/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';

const SystemStatus: React.FC<{}> = () => {
    const { translations } = useTranslation();

    return (
        <Link href={translations.topNavigation!.statusLink} target="_blank">
            <Button
                startIcon={< Icons.SystemStatus />}
                data-automationtestid={'header-link-systemStatus'}
            >
                <Typography>
                    {translations.topNavigation!.systemStatus}
                </Typography>
            </Button>
        </Link>
    );
};

export default SystemStatus;
