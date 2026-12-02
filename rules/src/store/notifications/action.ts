import dayjs from 'dayjs';
import { AppThunk } from '@/store';
import { Notification } from '@/models/Notification';
import { handleErrorAction } from '@/store/responseHandling/action';
import { getListNotifications, dismissNotification } from '@/services/api/notifications';
import { NotificationListType, setUnreadNotifications, setAllNotifications, setCursorPaginationState, setIsNotificationLoading, setIsNotificationOpen } from '@/store/notifications/slice';

export const toggleIsNotificationLoadingAction = (isLoading: boolean) =>
    (dispatch: any) => {
        dispatch(setIsNotificationLoading(isLoading));
    };

export const toggleIsNotificationOpenAction = (isOpen: boolean) =>
    (dispatch: any) => {
        dispatch(setIsNotificationOpen(isOpen));
    };

export const getSiteNotificationsAction = (
    listType: NotificationListType = 'UNREAD',
    loadMoreData = false
): AppThunk =>
    async (dispatch, getState) => {
        const {
            websitesState: {
                selectedWebsite: { siteId }
            },
            notificationsState: { unreadNotifications, allNotifications, cursorPaginationState }
        } = getState();

        const { notifications, pageSize, nextPageToken } = listType === 'UNREAD'
            ? { notifications: unreadNotifications, ...cursorPaginationState.unreadNotifications }
            : { notifications: allNotifications, ...cursorPaginationState.allNotifications };

        // already fetched once — tab switches render from state
        if (!loadMoreData && nextPageToken !== null) return;

        if (!loadMoreData) dispatch(toggleIsNotificationLoadingAction(true));

        try {
            const response = await getListNotifications(siteId, {
                pageSize,
                ...(listType === 'UNREAD' ? { dismissed: false } : {}),
                ...(loadMoreData && nextPageToken ? { pageToken: nextPageToken } : {}),
            });

            if (response.status === 200) {
                const notificationList = loadMoreData
                    ? [...notifications, ...response.data.notifications]
                    : response.data.notifications;

                if (listType === 'ALL') {
                    dispatch(setAllNotifications(notificationList));
                } else {
                    const unreadCount = notificationList.filter(
                        notification => !notification.dismissedAt
                    ).length;

                    const last24Hours: Notification[] = [];
                    const allPast: Notification[] = [];

                    notificationList.forEach(notification => {
                        const isLast24Hours =
                            !!notification.createdAt &&
                            dayjs().diff(dayjs(notification.createdAt), 'hour') < 24;

                        (isLast24Hours ? last24Hours : allPast).push(notification);
                    });

                    dispatch(
                        setUnreadNotifications({
                            unreadNotifications: notificationList,
                            unreadCount,
                            last24Hours,
                            allPast
                        })
                    );
                }

                dispatch(setCursorPaginationState({
                    listType,
                    nextPageToken: response.data.nextPageToken ?? ''
                }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true, skipErrorCodes: [404] }));
        } finally {
            dispatch(toggleIsNotificationLoadingAction(false));
        }
    };

export const dismissSiteNotificationAction = (notificationId: number): AppThunk =>
    async (dispatch, getState) => {
        try {
            const response = await dismissNotification(notificationId);

            if (response.status === 200) {
                const {
                    notificationsState: { unreadNotifications, last24Hours, allPast, allNotifications }
                } = getState();

                const remainingUnread = unreadNotifications.filter(
                    notification => notification.id !== notificationId
                );

                dispatch(
                    setUnreadNotifications({
                        unreadNotifications: remainingUnread,
                        unreadCount: remainingUnread.length,
                        last24Hours: last24Hours.filter(
                            notification => notification.id !== notificationId
                        ),
                        allPast: allPast.filter(
                            notification => notification.id !== notificationId
                        )
                    })
                );

                dispatch(
                    setAllNotifications(allNotifications.map(notification =>
                        notification.id === notificationId
                            ? { ...notification, dismissedAt: dayjs().toISOString() }
                            : notification
                    ))
                );
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
    };
