export interface VerifyMfaOtpRequest {
    sessionCode?: string;
    execution?: string;
    tabId?: string;
    clientId?: string;
    kcState?: string;
    otp: string
};

export interface VerifyMfaOtpResponse {
    userId: string,
    mfaRequired: boolean,
    mfaType: string,
    authorizationUrl: string,
    nextUrl: string;
    sessionCode?: string;
    execution?: string;
    tabId?: string;
    clientId?: string;
    kcState?: string;
};

export interface VerifyMfaResendOtpRequest {
    sessionCode?: string;
    execution?: string;
    tabId?: string;
    clientId?: string;
    kcState?: string;
};

export interface VerifyMfaResendOtpResponse {
    sessionCode?: string;
    execution: string;
    tabId: string;
    clientId: string;
    kcState: string;
};

export interface VerifyMfaOtpErrorResponse {
    mfaRequired: boolean,
    mfaType: string,
    mfaState?: {
        sessionCode?: string;
        execution?: string;
        tabId?: string;
        clientId?: string;
        kcState?: string;
    }
};
