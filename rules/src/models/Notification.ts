import { NotificationType } from '@/enums/NotificationType';

export interface Notification {
    id: number;
    siteId: string;
    type: NotificationType | string;
    title: string;
    message: string;
    createdAt: string | null;
    dismissedAt: string | null;
}

