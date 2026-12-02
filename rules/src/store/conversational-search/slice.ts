import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { SessionUsageLimit } from '@/models/SessionUsageLimit';
import { ConversationalSearch } from '@/models/ConversationalSearch';

type FormState = {
    openDialog: boolean;
    formType: 'create' | 'edit';
    edited: boolean;
    openDiscardDialog: boolean;
    discardDialogConfirmationResolver?: (_value: boolean) => void;
};

export type FormAction = { type: 'OPEN_CREATE_FORM' }
    | { type: 'OPEN_EDIT_FORM' }
    | { type: 'CLOSE_FORM' }
    | { type: 'FORM_EDITED' }
    | { type: 'FORM_RESETED' }
    | { type: 'OPEN_DISCARD_DIALOG' }
    | { type: 'CLOSE_DISCARD_DIALOG' }
    | { type: 'TAB_NAVIGATE_OPEN_DISCARD_DIALOG', discardDialogConfirmationResolver: (_value: boolean) => void };

type ConversationalSearchState = {
    conversationalSearch: ConversationalSearch | null;
    sessionUsageLimit: SessionUsageLimit | null;
    isLoading: boolean;
    isSessionUsageLimitLoading: boolean;
    conversationalSearchActiveTabIndex: number;
    formState: FormState;
}

const initialState: ConversationalSearchState = {
    conversationalSearch: null,
    sessionUsageLimit: null,
    isLoading: true,
    isSessionUsageLimitLoading: true,
    conversationalSearchActiveTabIndex: 0,
    formState: {
        openDialog: false,
        formType: 'create',
        edited: false,
        openDiscardDialog: false
    },
};

const conversationalSearchSlice = createSlice({
    name: 'conversationalSearchState',
    initialState,
    reducers: {
        setConversationalSearch: (state, action: PayloadAction<ConversationalSearch>) => {
            return {
                ...state,
                conversationalSearch: action.payload
            };
        },
        setSessionUsageLimit: (state, action: PayloadAction<SessionUsageLimit>) => {
            return {
                ...state,
                sessionUsageLimit: action.payload
            };
        },
        setConversationalSearchActiveTabIndexState: (state, action: PayloadAction<number>) => {
            return {
                ...state,
                conversationalSearchActiveTabIndex: action.payload
            };
        },
        setIsLoadingState: (state, action: PayloadAction<boolean>) => {
            return {
                ...state,
                isLoading: action.payload
            };
        },
        setSessionUsageLimitIsLoadingState: (state, action: PayloadAction<boolean>) => {
            return {
                ...state,
                isSessionUsageLimitLoading: action.payload
            };
        },
        setFormState: (state, action: PayloadAction<FormAction>) => {
            switch (action.payload.type) {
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
                case 'TAB_NAVIGATE_OPEN_DISCARD_DIALOG':
                    return {
                        ...state,
                        formState: {
                            ...state.formState,
                            openDiscardDialog: true,
                            discardDialogConfirmationResolver: action.payload.discardDialogConfirmationResolver
                        },
                    };
                default:
                    return state;
            }
        },
        setConversationalSearchActiveTabIndex(state, action: PayloadAction<number>) {
            return {
                ...state,
                conversationalSearchActiveTabIndex: action.payload
            };
        },
    }
});

export const {
    setConversationalSearch,
    setSessionUsageLimit,
    setConversationalSearchActiveTabIndexState,
    setIsLoadingState,
    setSessionUsageLimitIsLoadingState,
    setFormState,
    setConversationalSearchActiveTabIndex
} = conversationalSearchSlice.actions;
export default conversationalSearchSlice;
