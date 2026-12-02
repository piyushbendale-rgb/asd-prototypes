import { useRef } from 'react';
import Icons from '@/components/ui/common/elements/Icons';
import { getSiteNotificationsAction } from '@/store/notifications/action';
import { useTranslation, useAppSelector, RootState, useAppDispatch } from '@/store';
import NotificationCard from '@/components/ui/application/top-nav/notifications/NotificationCard';
import NotificationSkeleton from '@/components/ui/application/top-nav/notifications/NotificationSkeleton';
import { SectionHeader, Container, LoadDataButton } from '@/components/ui/application/top-nav/notifications/styles/AllNotifications.style';

const AllNotifications = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const { allNotifications, isNotificationLoading, cursorPaginationState } = useAppSelector((state: RootState) => state.notificationsState);
    const notificationListRef = useRef<HTMLDivElement>(null);

    return (
        <NotificationSkeleton loading={isNotificationLoading}>
            <Container ref={notificationListRef}>
                <SectionHeader>{translations.topNavigation!.notificationAllTabTitleLabel}</SectionHeader>
                {allNotifications.map(notification => (
                    <NotificationCard
                        key={notification.id}
                        notification={notification}
                    />
                ))}
                {!!cursorPaginationState.allNotifications.nextPageToken && (
                    <LoadDataButton
                        endIcon={<Icons.Replay />}
                        onClick={async () => {
                            await appDispatch(
                                getSiteNotificationsAction(
                                    'ALL',
                                    true
                                )
                            );

                            notificationListRef.current?.scrollBy({
                                top: 500,
                                behavior: 'smooth',
                            });
                        }}
                    >
                        {translations.topNavigation!.notificationLoadMoreLabel}
                    </LoadDataButton>
                )}
            </Container>
        </NotificationSkeleton>
    );
};

export default AllNotifications;
