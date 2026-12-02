import { MfaType } from '@/enums/mfa-type';

export interface AuthMFADetails {
    clientId?: string;
    execution?: string;
    kcState?: string;
    mfaRequired?: boolean;
    mfaType?: MfaType;
    sessionCode?: string;
    tabId?: string;
    userId?: string;
    email?: string;
};
