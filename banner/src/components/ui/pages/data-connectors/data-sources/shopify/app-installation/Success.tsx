import delay from 'lodash/delay';
import { useEffect } from 'react';
import { useRouter } from 'next/router';
import { useTranslation } from '@/store';
import Icons from '@/components/ui/common/elements/Icons';;
import Typography from '@/components/ui/common/elements/layout/Typography';
import { Container } from '@/components/ui/pages/data-connectors/data-sources/shopify/app-installation/styles/Success.style';

const Success: React.FC = () => {
    const router = useRouter();
    const { translations } = useTranslation();

    useEffect(() => {
        delay(() => {
            window.location.href = '/data-connectors/data-sources/shopify';
        }, 2000);
    }, [router]);

    return (
        <Container>
            <Icons.CheckCircleOutlined />
            <Typography>{translations.shopify!.appInstallationSuccessTitle}</Typography>
            <Typography>{translations.shopify!.appInstallationSuccessSubtitle}</Typography>
        </Container>
    );
};

export default Success;
