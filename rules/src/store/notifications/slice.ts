import { Notification } from '@/models/Notification';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import CursorPaginationState from '@/models/CursorPaginationState';

export type NotificationListType = 'UNREAD' | 'ALL';

export type NotificationState = {
    isNotificationLoading: boolean;
    isNotificationOpen: boolean;
    unreadNotifications: Notification[];
    allNotifications: Notification[];
    unreadCount: number;
    last24Hours: Notification[];
    allPast: Notification[];
    cursorPaginationState: {
        unreadNotifications: CursorPaginationState;
        allNotifications: CursorPaginationState;
    };
}

const initialState: NotificationState = {
    isNotificationLoading: true,
    isNotificationOpen: false,
    unreadNotifications: [],
    allNotifications: [],
    unreadCount: 0,
    last24Hours: [],
    allPast: [],
    cursorPaginationState: {
        unreadNotifications: {
            pageSize: 50,
            nextPageToken: null,
        },
        allNotifications: {
            pageSize: 50,
            nextPageToken: null,
        },
    },
};

const notificationsSlice = createSlice({
    name: 'notificationsState',
    initialState,
    reducers: {
        setIsNotificationOpen: (state, action: PayloadAction<boolean>) => {
            return {
                ...state,
                isNotificationOpen: action.payload
            };
        },
        setIsNotificationLoading: (state, action: PayloadAction<boolean>) => {
            return {
                ...state,
                isNotificationLoading: action.payload
            };
        },
        setUnreadNotifications: (state, action: PayloadAction<{
            unreadNotifications: Notification[];
            unreadCount: number;
            last24Hours: Notification[];
            allPast: Notification[];
        }>) => {
            return {
                ...state,
                unreadNotifications: action.payload.unreadNotifications,
                unreadCount: action.payload.unreadCount,
                last24Hours: action.payload.last24Hours,
                allPast: action.payload.allPast
            };
        },
        setAllNotifications: (state, action: PayloadAction<Notification[]>) => {
            return {
                ...state,
                allNotifications: action.payload
            };
        },
        setCursorPaginationState: (state, action: PayloadAction<{
            listType: NotificationListType;
            nextPageToken: string;
        }>) => {
            const listKey = action.payload.listType === 'UNREAD'
                ? 'unreadNotifications'
                : 'allNotifications';

            return {
                ...state,
                cursorPaginationState: {
                    ...state.cursorPaginationState,
                    [listKey]: {
                        ...state.cursorPaginationState[listKey],
                        nextPageToken: action.payload.nextPageToken
                    }
                }
            };
        },
    }
});

export const {
    setIsNotificationOpen,
    setIsNotificationLoading,
    setUnreadNotifications,
    setAllNotifications,
    setCursorPaginationState,
} = notificationsSlice.actions;
export default notificationsSlice;
