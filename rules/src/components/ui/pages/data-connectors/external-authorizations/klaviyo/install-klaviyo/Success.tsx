import delay from 'lodash/delay';
import { useEffect } from 'react';
import { useRouter } from 'next/router';
import { useTranslation } from '@/store';
import Icons from '@/components/ui/common/elements/Icons';;
import Typography from '@/components/ui/common/elements/layout/Typography';
import { Container } from '@/components/ui/pages/data-connectors/external-authorizations/klaviyo/install-klaviyo/styles/Success.style';

const Success: React.FC = () => {
    const router = useRouter();
    const { translations } = useTranslation();

    useEffect(() => {
        delay(() => {
            window.location.href = '/data-connectors/external-authorizations/klaviyo';
        }, 2000);
    }, [router]);

    return (
        <Container>
            <Icons.CheckCircleOutlined />
            <Typography>{translations.klaviyo!.appInstallationSuccessTitle}</Typography>
            <Typography>{translations.klaviyo!.appInstallationSuccessSubtitle}</Typography>
        </Container>
    );
};

export default Success;
