import dayjs from 'dayjs';
import { Typography } from '@mui/material';
import { getNotificationDate } from '@/utils/date';
import { Notification } from '@/models/Notification';
import relativeTime from 'dayjs/plugin/relativeTime';
import { useAppDispatch, useTranslation } from '@/store';
import Icons from '@/components/ui/common/elements/Icons';
import { NotificationType } from '@/enums/NotificationType';
import { dismissSiteNotificationAction } from '@/store/notifications/action';
import { Card, Title, SubTitle, ReadButton } from '@/components/ui/application/top-nav/notifications/styles/NotificationCard.style';

dayjs.extend(relativeTime);

const NotificationCard: React.FC<{
    notification: Notification;
}> = ({
    notification,
}) => {
        const appDispatch = useAppDispatch();
        const { translations } = useTranslation();

        return (
            <Card
                CardType={notification.type as NotificationType}
                isDismissed={!!notification.dismissedAt}>
                <Title>
                    <Typography>
                        {notification.type === NotificationType.INFO && <Icons.InfoOutlined />}
                        {notification.type === NotificationType.SUCCESS && <Icons.CheckOutlined />}
                        {notification.type === NotificationType.WARNING && <Icons.WarningAmberOutlined />}
                        {notification.type === NotificationType.ERROR && <Icons.WarningAmberOutlined />}
                        {notification.title}
                    </Typography>
                    <Typography>{getNotificationDate(notification.createdAt)}</Typography>
                </Title>
                <SubTitle>{notification.message}</SubTitle>

                {!notification.dismissedAt
                    && <ReadButton
                        variant='text'
                        disableRipple
                        onClick={() => {
                            appDispatch(dismissSiteNotificationAction(notification.id));
                        }}
                    >
                        {translations.topNavigation!.notificationMarkAsReadLabel}
                    </ReadButton>
                }
            </Card>
        );
    };

export default NotificationCard;
