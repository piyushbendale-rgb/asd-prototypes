import { useTranslation } from '@/store';
import Link from '@/components/ui/common/link/Index';
import Icons from '@/components/ui/common/elements/Icons';
import Button from '@/components/ui/common/elements/input/Button/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { Container } from '@/components/ui/pages/data-connectors/data-sources/shopify/app-installation/styles/Error.style';

const Error: React.FC = () => {
    const { translations } = useTranslation();

    return (
        <Container>
            <Icons.WarningAmberOutlined />
            <Typography>{translations.shopify!.appInstallationErrorTitle}</Typography>
            <Typography>{translations.shopify!.appInstallationErrorSubtitle}</Typography>
            <Link href='/data-connectors/data-sources'>
                <Button variant='outlined'>
                    {translations.shopify!.appInstallationBackButtonLabel}
                </Button>
            </Link>
        </Container>
    );
};

export default Error;
