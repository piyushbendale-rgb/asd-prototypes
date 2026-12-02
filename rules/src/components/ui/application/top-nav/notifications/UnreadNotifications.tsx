import { useRef } from 'react';
import Icons from '@/components/ui/common/elements/Icons';
import { getSiteNotificationsAction } from '@/store/notifications/action';
import { useTranslation, useAppSelector, RootState, useAppDispatch } from '@/store';
import NotificationCard from '@/components/ui/application/top-nav/notifications/NotificationCard';
import NotificationSkeleton from '@/components/ui/application/top-nav/notifications/NotificationSkeleton';
import { SectionHeader, Container, LoadDataButton } from '@/components/ui/application/top-nav/notifications/styles/UnreadNotifications.style';

const UnreadNotifications = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const { allPast, last24Hours, isNotificationLoading, cursorPaginationState } = useAppSelector((state: RootState) => state.notificationsState);
    const notificationListRef = useRef<HTMLDivElement>(null);

    return (
        <NotificationSkeleton loading={isNotificationLoading}>
            <Container ref={notificationListRef}>
                {last24Hours.length > 0
                    && <>
                        <SectionHeader>{translations.topNavigation!.notificationLast24HoursLabel}</SectionHeader>
                        {last24Hours?.map(notification => (
                            <NotificationCard
                                key={notification.id}
                                notification={notification}
                            />
                        ))}
                    </>}
                {allPast.length > 0
                    && <>
                        <SectionHeader>{translations.topNavigation!.notificationAllPastLabel}</SectionHeader>
                        {allPast.map(notification => (
                            <NotificationCard
                                key={notification.id}
                                notification={notification}
                            />
                        ))}
                    </>
                }
                {!!cursorPaginationState.unreadNotifications.nextPageToken && (
                    <LoadDataButton
                        endIcon={<Icons.Replay />}
                        onClick={async () => {
                            await appDispatch(
                                getSiteNotificationsAction(
                                    'UNREAD',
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

export default UnreadNotifications;
