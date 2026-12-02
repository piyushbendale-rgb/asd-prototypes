import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import Tab from '@/components/ui/common/elements/navigation/Tabs/Tab';
import Tabs from '@/components/ui/common/elements/navigation/Tabs/Index';
import TabPanel from '@/components/ui/common/elements/navigation/Tabs/TabPanel';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import { IconButton } from '@/components/ui/application/top-nav/support-menu/styles/Index.style';
import AllNotifications from '@/components/ui/application/top-nav/notifications/AllNotifications';
import EmptyNotification from '@/components/ui/application/top-nav/notifications/EmptyNotification';
import UnreadNotifications from '@/components/ui/application/top-nav/notifications/UnreadNotifications';
import { getSiteNotificationsAction, toggleIsNotificationOpenAction } from '@/store/notifications/action';
import { Drawer, DrawerHeader, NotificationBadge, TabContainer } from '@/components/ui/application/top-nav/notifications/styles/PageContent.style';

const PageContent = () => {
    const pathname = usePathname();
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const [notificationActiveTabIndex, setNotificationActiveTabIndex] = useState(0);
    const { unreadCount, isNotificationOpen, isNotificationLoading, unreadNotifications, allNotifications, cursorPaginationState } = useAppSelector((state: RootState) => state.notificationsState);

    useEffect(() => {
        appDispatch(toggleIsNotificationOpenAction(false));
    }, [pathname, appDispatch]);

    const handleClick = () => {
        appDispatch(toggleIsNotificationOpenAction(!isNotificationOpen));
    };

    const handleClose = () => {
        appDispatch(toggleIsNotificationOpenAction(false));
    };

    const handleChange = (_event: React.SyntheticEvent, newValue: number) => {
        setNotificationActiveTabIndex(newValue);
        appDispatch(getSiteNotificationsAction(newValue === 0 ? 'UNREAD' : 'ALL'));
    };

    return (
        <>
            <NotificationBadge
                onClick={handleClick}
                badgeContent={cursorPaginationState.unreadNotifications.nextPageToken ? `${unreadCount}+` : unreadCount}
            >
                <IconButton
                    aria-haspopup='true'
                    icon={unreadCount > 0
                        ? 'Notifications'
                        : 'NotificationsOutlined'}
                    active={isNotificationOpen}
                    aria-expanded={isNotificationOpen}
                    disabled={isNotificationLoading}
                />
            </NotificationBadge>
            <Drawer
                anchor='right'
                variant='temporary'
                onClose={handleClose}
                open={isNotificationOpen}
            >
                <DrawerHeader>
                    <span>{translations.topNavigation!.notificationUnreadLabel}</span>
                    <IconButton
                        icon='Close'
                        onClick={handleClose}
                        active={isNotificationOpen}
                    />
                </DrawerHeader>
                <TabContainer>
                    <Tabs value={notificationActiveTabIndex} onChange={handleChange} aria-label='notifications tabs'>
                        <Tab data-automationtestid='tab-menu-1' label={translations.topNavigation!.notificationTabUnreadLabel} />
                        <Tab data-automationtestid='tab-menu-2' label={translations.topNavigation!.notificationTabAllLabel} />
                    </Tabs>
                </TabContainer>
                <TabPanel value={notificationActiveTabIndex} index={0}>
                    {(!isNotificationLoading
                        && cursorPaginationState.unreadNotifications.nextPageToken !== null
                        && unreadNotifications.length === 0)
                        ? <EmptyNotification />
                        : <UnreadNotifications />
                    }
                </TabPanel>
                <TabPanel value={notificationActiveTabIndex} index={1}>
                    {(!isNotificationLoading
                        && cursorPaginationState.allNotifications.nextPageToken !== null
                        && allNotifications.length === 0)
                        ? <EmptyNotification />
                        : <AllNotifications />
                    }
                </TabPanel>
            </Drawer>
        </>
    );
};

export default PageContent;
