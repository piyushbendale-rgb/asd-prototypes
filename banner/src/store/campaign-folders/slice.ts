import { CampaignFolder } from '@/models/CampaignFolder';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import CursorPaginationState from '@/models/CursorPaginationState';

type FormState = {
    openDialog: boolean;
    formType: 'create' | 'edit';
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

type CampaignFoldersState = {
    campaignFolders: Map<number, CampaignFolder> | null;
    currentCampaignFolder: CampaignFolder | null;
    activeTab: number;
    openDiscardDialog: boolean;
    formState: FormState;
    isLoading: boolean;
    cursorPaginationState: CursorPaginationState;
}

const initialState: CampaignFoldersState = {
    campaignFolders: null,
    currentCampaignFolder: null,
    activeTab: 1,
    openDiscardDialog: false,
    formState: {
        openDialog: false,
        formType: 'create',
        edited: false,
        openDiscardDialog: false
    },
    isLoading: true,
    cursorPaginationState: {
        pageSize: 1000,
        nextPageToken: null
    }
};

const campaignFoldersSlice = createSlice({
    name: 'campaignFoldersState',
    initialState,
    reducers: {
        setCampaignFolders: (state, action: PayloadAction<Map<number, CampaignFolder>>) => {
            return {
                ...state,
                campaignFolders: action.payload
            };
        },
        setCurrentCampaignFolder: (state, action: PayloadAction<CampaignFolder | null>) => {
            return {
                ...state,
                currentCampaignFolder: action.payload
            };
        },
        setActiveTab: (state, action: PayloadAction<number>) => {
            return {
                ...state,
                activeTab: action.payload
            };
        },
        setIsLoadingState: (state, action: PayloadAction<boolean>) => {
            return {
                ...state,
                isLoading: action.payload
            };
        },
        setCursorPaginationState: (state, action: PayloadAction<{ nextPageToken: string | null }>) => {
            return {
                ...state,
                cursorPaginationState: {
                    ...state.cursorPaginationState,
                    nextPageToken: action.payload.nextPageToken
                }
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
    }
});

export const {
    setCampaignFolders,
    setCurrentCampaignFolder,
    setActiveTab,
    setFormState,
    setCursorPaginationState,
    setIsLoadingState
} = campaignFoldersSlice.actions;
export default campaignFoldersSlice;
