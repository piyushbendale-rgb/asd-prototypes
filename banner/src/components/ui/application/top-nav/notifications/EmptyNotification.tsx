import { useTranslation } from '@/store';
import Icons from '@/components/ui/common/elements/Icons';
import { Title, Container } from '@/components/ui/application/top-nav/notifications/styles/EmptyNotification.style';


const EmptyNotification = () => {
    const { translations } = useTranslation();

    return (
        <Container>
            <Icons.NotificationsOutlined />
            <Title>{translations.topNavigation!.notificationEmptyLabel}</Title>
        </Container>
    );
};

export default EmptyNotification;
