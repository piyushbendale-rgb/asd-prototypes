import { DunningStatusType, SubscriptionStatusType } from '@/enums/subscription-status-types';

export interface ServicePlan {
    enabled: boolean;
    companyId: string;
    subscriptionId: string;
    subscriptionStatus: SubscriptionStatusType;
    dunningStatus: DunningStatusType;
    overrideBillingLockout: boolean;
}
