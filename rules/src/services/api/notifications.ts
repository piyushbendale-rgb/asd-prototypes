import { get, post } from '@/services/api/http';
import { Notification } from '@/models/Notification';
import { AxiosResponse, Params } from '@/services/api/http/types';

export const getListNotifications = async (siteId: string, params?: Params): Promise<AxiosResponse<{ notifications: Array<Notification>; nextPageToken?: string | null }>> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_CORE_API_SYS_V1}v1/core/tmp/user/notifications`;
        const response = await get(url, { siteId, ...params });
        return response;
    } catch (error) {
        throw error;
    }
};

export const dismissNotification = async (notificationId: number): Promise<AxiosResponse<void>> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_CORE_API_SYS_V1}v1/core/tmp/user/notifications/${notificationId}/:dismiss`;
        const response = await post(url);
        return response;
    } catch (error) {
        throw error;
    }
};
