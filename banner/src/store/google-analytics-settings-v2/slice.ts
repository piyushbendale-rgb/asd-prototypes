import { AccountSummaries } from '@/models/AccountSummaries';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { GoogleAnalyticsSettingsV2 } from '@/models/GoogleAnalyticsSettingsV2';

type FormState = {
    openDialog: boolean;
    edited: boolean;
    openDiscardDialog: boolean;
};

export type FormAction = { type: 'OPEN_CREATE_FORM' }
    | { type: 'OPEN_EDIT_FORM' }
    | { type: 'CLOSE_FORM' }
    | { type: 'FORM_EDITED' }
    | { type: 'FORM_RESETED' }
    | { type: 'OPEN_DISCARD_DIALOG' }
    | { type: 'CLOSE_DISCARD_DIALOG' };

export type GoogleAnalyticsSettingsV2State = {
    isLoading: boolean;
    googleAnalyticsSettingsV2: GoogleAnalyticsSettingsV2 | null;
    formState: FormState;
    gaManageRecordFormState: FormState;
    accountSummaries: Array<AccountSummaries> | null;
    audience: string | null;
    openSetProfileDialog: boolean;
    currentSiteId: string | null
    configurationsBySite: GoogleAnalyticsSettingsV2 | null;
    singleConfigurationIsLoading: boolean;
}

const initialState: GoogleAnalyticsSettingsV2State = {
    isLoading: true,
    googleAnalyticsSettingsV2: null,
    accountSummaries: null,
    audience: null,
    openSetProfileDialog: false,
    formState: {
        openDialog: false,
        edited: false,
        openDiscardDialog: false,
    },
    gaManageRecordFormState: {
        openDialog: false,
        edited: false,
        openDiscardDialog: false,
    },
    currentSiteId: null,
    configurationsBySite: null,
    singleConfigurationIsLoading: true
};

const googleAnalyticsSettingsV2Slice = createSlice({
    name: 'googleAnalyticsSettingsV2State',
    initialState,
    reducers: {
        setGoogleAnalyticsSettingsV2: (state, action: PayloadAction<GoogleAnalyticsSettingsV2>) => {
            return {
                ...state,
                googleAnalyticsSettingsV2: action.payload
            };
        },
        setIsLoadingState: (state, action: PayloadAction<boolean>) => {
            return {
                ...state,
                isLoading: action.payload
            };
        },
        setFormState: (state, action: PayloadAction<FormAction>) => {
            switch (action.payload.type) {
                case 'OPEN_CREATE_FORM':
                    return {
                        ...state,
                        formState: {
                            ...state.formState,
                            openDialog: true,
                            formType: 'create'
                        }
                    };
                case 'OPEN_EDIT_FORM':
                    return {
                        ...state,
                        formState: {
                            ...state.formState,
                            openDialog: true,
                            formType: 'edit'
                        }
                    };
                case 'CLOSE_FORM':
                    return {
                        ...state,
                        formState: {
                            ...state.formState,
                            openDialog: false,
                            edited: false,
                            openDiscardDialog: false
                        }
                    };
                case 'FORM_EDITED':
                    return {
                        ...state,
                        formState: {
                            ...state.formState,
                            edited: true
                        }
                    };
                case 'FORM_RESETED':
                    return {
                        ...state,
                        formState: {
                            ...state.formState,
                            edited: false
                        }
                    };
                case 'OPEN_DISCARD_DIALOG':
                    return {
                        ...state,
                        formState: {
                            ...state.formState,
                            edited: true,
                            openDiscardDialog: true,
                        },
                    };
                case 'CLOSE_DISCARD_DIALOG':
                    return {
                        ...state,
                        formState: {
                            ...state.formState,
                            edited: true,
                            openDiscardDialog: false,
                        },
                    };
                default:
                    return state;
            }
        },
        setGAManageRecordFormState: (state, action: PayloadAction<FormAction>) => {
            switch (action.payload.type) {
                case 'OPEN_CREATE_FORM':
                    return {
                        ...state,
                        gaManageRecordFormState: {
                            ...state.gaManageRecordFormState,
                            openDialog: true,
                            formType: 'create'
                        }
                    };
                case 'OPEN_EDIT_FORM':
                    return {
                        ...state,
                        gaManageRecordFormState: {
                            ...state.gaManageRecordFormState,
                            openDialog: true,
                            formType: 'edit'
                        }
                    };
                case 'CLOSE_FORM':
                    return {
                        ...state,
                        gaManageRecordFormState: {
                            ...state.gaManageRecordFormState,
                            openDialog: false,
                            edited: false,
                            openDiscardDialog: false
                        }
                    };
                case 'FORM_EDITED':
                    return {
                        ...state,
                        gaManageRecordFormState: {
                            ...state.gaManageRecordFormState,
                            edited: true
                        }
                    };
                case 'FORM_RESETED':
                    return {
                        ...state,
                        gaManageRecordFormState: {
                            ...state.gaManageRecordFormState,
                            edited: false
                        }
                    };
                case 'OPEN_DISCARD_DIALOG':
                    return {
                        ...state,
                        gaManageRecordFormState: {
                            ...state.gaManageRecordFormState,
                            edited: true,
                            openDiscardDialog: true,
                        },
                    };
                case 'CLOSE_DISCARD_DIALOG':
                    return {
                        ...state,
                        gaManageRecordFormState: {
                            ...state.gaManageRecordFormState,
                            edited: true,
                            openDiscardDialog: false,
                        },
                    };
                default:
                    return state;
            }
        },
        setAccountSummaries: (state, action: PayloadAction<Array<AccountSummaries>>) => {
            return {
                ...state,
                accountSummaries: action.payload
            };
        },
        setAudience: (state, action: PayloadAction<string>) => {
            return {
                ...state,
                audience: action.payload
            };
        },
        setOpenSetProfileDialog: (state, action: PayloadAction<boolean>) => {
            return {
                ...state,
                openSetProfileDialog: action.payload
            };
        },
        setCurrentSiteIdForConfiguration: (state, action: PayloadAction<string>) => {
            return {
                ...state,
                currentSiteId: action.payload
            };
        },
        setConfigurationsBySite: (state, action: PayloadAction<GoogleAnalyticsSettingsV2>) => {
            return {
                ...state,
                configurationsBySite: action.payload
            };
        },
        setSingleConfigurationIsLoadingState: (state, action: PayloadAction<boolean>) => {
            return {
                ...state,
                singleConfigurationIsLoading: action.payload
            };
        },
    }
});

export const {
    setGoogleAnalyticsSettingsV2,
    setIsLoadingState,
    setFormState,
    setGAManageRecordFormState,
    setAccountSummaries,
    setAudience,
    setOpenSetProfileDialog,
    setCurrentSiteIdForConfiguration,
    setConfigurationsBySite,
    setSingleConfigurationIsLoadingState
} = googleAnalyticsSettingsV2Slice.actions;

export default googleAnalyticsSettingsV2Slice;
