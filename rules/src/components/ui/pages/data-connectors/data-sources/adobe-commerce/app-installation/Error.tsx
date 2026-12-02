import { useTranslation } from '@/store';
import Link from '@/components/ui/common/link/Index';
import Icons from '@/components/ui/common/elements/Icons';
import Button from '@/components/ui/common/elements/input/Button/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { Container } from '@/components/ui/pages/data-connectors/data-sources/adobe-commerce/app-installation/styles/Error.style';

const Error: React.FC = () => {
    const { translations } = useTranslation();

    return (
        <Container>
            <Icons.WarningAmberOutlined />
            <Typography>{translations.adobeCommerce!.appInstallationErrorTitle}</Typography>
            <Typography>{translations.adobeCommerce!.appInstallationErrorSubtitle}</Typography>
            <Link href='/data-connectors/data-sources'>
                <Button variant='outlined'>
                    {translations.adobeCommerce!.appInstallationBackButtonLabel}
                </Button>
            </Link>
        </Container>
    );
};

export default Error;
