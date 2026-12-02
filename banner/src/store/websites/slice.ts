import { Website } from '@/models/Websites';
import { Currencies } from '@/models/Currencies';
import { WebsiteType } from '@/enums/websites-type';
import { CurrencySymbol } from '@/enums/currency-symbol';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { PriorityTypesResponse } from '@/models/PriorityType';
import CursorPaginationState from '@/models/CursorPaginationState';

type FormState = {
    openDialog: boolean;
    edited: boolean;
    openDiscardDialog: boolean;
    discardDialogConfirmationResolver?: (_value: boolean) => void;
};

export type FormAction = { type: 'FORM_EDITED' }
    | { type: 'FORM_RESETED' }
    | { type: 'OPEN_DISCARD_DIALOG' }
    | { type: 'CLOSE_DISCARD_DIALOG' }
    | { type: 'TAB_NAVIGATE_OPEN_DISCARD_DIALOG', discardDialogConfirmationResolver: (_value: boolean) => void };

export type WebsitesState = {
    websites: Array<string>;
    isLoading: boolean;
    selectedWebsite: Website & { currencySymbol: CurrencySymbol };
    keyword: string | null;
    formState: FormState;
    siteInfoActiveTabIndex: number;
    catelogWebsites: Array<string>;
    cursorPaginationState: CursorPaginationState;
    priorityTypes: PriorityTypesResponse;
    isPriorityTypesLoading: boolean;
    currencies: Array<Currencies>;
    isCurrenciesLoading: boolean;
}

const initialState: WebsitesState = {
    websites: [],
    selectedWebsite: {
        name: '',
        siteId: '',
        platform: '',
        enabled: false,
        priorityType: WebsiteType.PRODUCTION,
        domainName: '',
        deactivatedAt: '',
        currencyCode: '',
        key: '',
        secretKey: '',
        id: 0,
        currencySymbol: CurrencySymbol.USD,
        createdAt: ''
    },
    isLoading: true,
    keyword: '',
    formState: {
        openDialog: false,
        edited: false,
        openDiscardDialog: false
    },
    siteInfoActiveTabIndex: 0,
    catelogWebsites: [],
    cursorPaginationState: {
        pageSize: 500,   // based on server side limit for now
        nextPageToken: null
    },
    priorityTypes: {
        defaultValue: '',
        message: '',
        messageCode: '',
        values: []
    },
    isPriorityTypesLoading: true,
    currencies: [],
    isCurrenciesLoading: true
};

const websitesSlice = createSlice({
    name: 'websitesState',
    initialState,
    reducers: {
        setSelectedWebsite: (state, action: PayloadAction<Website>) => {
            return {
                ...state,
                selectedWebsite: {
                    ...action.payload,
                    currencySymbol: CurrencySymbol[action.payload.currencyCode as keyof typeof CurrencySymbol] ?? action.payload.currencyCode ?? ''
                }
            };
        },
        setWebsites: (state, action: PayloadAction<Array<Pick<Website, 'id' | 'siteId' | 'domainName' | 'name' | 'enabled'>>>) => {
            return {
                ...state,
                websites: action.payload.map(website => website.siteId)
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
        setIsLoadingState: (state, action: PayloadAction<boolean>) => {
            return {
                ...state,
                isLoading: action.payload
            };
        },
        setKeyword: (state, action: PayloadAction<string | null>) => {
            return {
                ...state,
                keyword: action.payload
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
        setSiteInfoActiveTabIndex(state, action: PayloadAction<number>) {
            return {
                ...state,
                siteInfoActiveTabIndex: action.payload
            };
        },
        setCatelogWebsites(state, action: PayloadAction<Array<string>>) {
            return {
                ...state,
                catelogWebsites: action.payload
            };
        },
        setPriorityTypes(state, action: PayloadAction<PriorityTypesResponse>) {
            return {
                ...state,
                priorityTypes: action.payload
            };
        },
        setIsPriorityTypesLoadingState: (state, action: PayloadAction<boolean>) => {
            return {
                ...state,
                isPriorityTypesLoading: action.payload
            };
        },
        setCurrencies(state, action: PayloadAction<Array<Currencies>>) {
            return {
                ...state,
                currencies: action.payload
            };
        },
        setIsCurrenciesLoadingState: (state, action: PayloadAction<boolean>) => {
            return {
                ...state,
                isCurrenciesLoading: action.payload
            };
        },
    }
});

export const {
    setSelectedWebsite,
    setWebsites,
    setIsLoadingState,
    setKeyword,
    setFormState,
    setSiteInfoActiveTabIndex,
    setCatelogWebsites,
    setCursorPaginationState,
    setPriorityTypes,
    setIsPriorityTypesLoadingState,
    setCurrencies,
    setIsCurrenciesLoadingState
} = websitesSlice.actions;
export default websitesSlice;
