import { useTranslation } from '@/store';
import Link from '@/components/ui/common/link/Index';
import Icons from '@/components/ui/common/elements/Icons';
import Button from '@/components/ui/common/elements/input/Button/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { Container } from '@/components/ui/pages/data-connectors/external-authorizations/attentive/install-attentive/styles/Error.style';

const Error: React.FC = () => {
    const { translations } = useTranslation();

    return (
        <Container>
            <Icons.WarningAmberOutlined />
            <Typography>{translations.attentive!.appInstallationErrorTitle}</Typography>
            <Typography>{translations.attentive!.appInstallationErrorSubtitle}</Typography>
            <Link href='/data-connectors/external-authorizations/attentive'>
                <Button variant='outlined'>
                    {translations.attentive!.appInstallationBackButtonLabel}
                </Button>
            </Link>
        </Container>
    );
};

export default Error;
