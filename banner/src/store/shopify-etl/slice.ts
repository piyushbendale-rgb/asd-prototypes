import { ShopifyEtlBlog } from '@/models/ShopifyEtlBlog';
import { ShopifyEtlLocale } from '@/models/ShopifyEtlLocale';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { ShopifyEtlAppInfo } from '@/models/ShopifyEtlAppInfo';
import { MetaFieldOption } from '@/models/MetaFieldDefinitions';
import { ShopifyEtlLocation } from '@/models/ShopifyEtlLocation';
import { ShopifyEtlShopInfo } from '@/models/ShopifyEtlShopInfo';
import { ShopifyEtlPublication } from '@/models/ShopifyEtlPublication';

type FormState = {
    openDialog: boolean;
    edited: boolean;
    openDiscardDialog: boolean;
    openStoreDataAccessDialog: boolean;
};

export type FormAction = { type: 'FORM_EDITED' }
    | { type: 'FORM_RESETED' }
    | { type: 'OPEN_DISCARD_DIALOG' }
    | { type: 'CLOSE_DISCARD_DIALOG' }
    | { type: 'OPEN_STORE_DATA_ACCESS_DIALOG' }
    | { type: 'CLOSE_STORE_DATA_ACCESS_DIALOG' };

export type ShopifyActionTypes = 'app-installation' | 'access-scope' | 'personalization' | 'webpixel' | 'storefront';
export type ShopifyEtlState = {
    isLoading: boolean,
    publications: ShopifyEtlPublication[] | null,
    locations: ShopifyEtlLocation[] | null,
    locales: ShopifyEtlLocale[] | null,
    blogs: ShopifyEtlBlog[] | null,
    appInfo: ShopifyEtlAppInfo | null,
    shopInfo: ShopifyEtlShopInfo | null,
    shopifyAccessScope: string[] | null,
    defaultShopifyAPIVersion: string,
    shopifyAPIVersions: string[],
    isShopifyUninstalled: boolean,
    formState: FormState,
    shopifyEtlCircularLoading: boolean,
    shopifyEtlDeltaCircularLoading: boolean,
    metaFieldOptions: MetaFieldOption[],
    variantMetaFieldOption: MetaFieldOption[]
};

const initialState: ShopifyEtlState = {
    isLoading: true,
    publications: null,
    locations: null,
    locales: null,
    blogs: null,
    appInfo: null,
    shopInfo: null,
    shopifyAccessScope: null,
    defaultShopifyAPIVersion: '',
    shopifyAPIVersions: [],
    isShopifyUninstalled: false,
    formState: {
        openDialog: false,
        edited: false,
        openDiscardDialog: false,
        openStoreDataAccessDialog: false,
    },
    shopifyEtlCircularLoading: false,
    shopifyEtlDeltaCircularLoading: false,
    metaFieldOptions: [],
    variantMetaFieldOption: []
};

const shopifyEtlSlice = createSlice({
    name: 'shopifyEtlState',
    initialState,
    reducers: {
        setIsLoadingState: (state, action: PayloadAction<boolean>) => {
            return {
                ...state,
                isLoading: action.payload
            };
        },
        setShopifyEtlPublications: (state, action: PayloadAction<ShopifyEtlState['publications']>) => {
            return {
                ...state,
                publications: action.payload
            };
        },
        setShopifyEtlCircularLoading: (state, action: PayloadAction<boolean>) => {
            return {
                ...state,
                shopifyEtlCircularLoading: action.payload
            };
        },
        setShopifyEtlDeltaCircularLoading: (state, action: PayloadAction<boolean>) => {
            return {
                ...state,
                shopifyEtlDeltaCircularLoading: action.payload
            };
        },
        setShopifyEtlLocations: (state, action: PayloadAction<ShopifyEtlState['locations']>) => {
            return {
                ...state,
                locations: action.payload
            };
        },
        setShopifyEtlLocales: (state, action: PayloadAction<ShopifyEtlState['locales']>) => {
            return {
                ...state,
                locales: action.payload
            };
        },
        setShopifyEtlBlogs: (state, action: PayloadAction<ShopifyEtlState['blogs']>) => {
            return {
                ...state,
                blogs: action.payload
            };
        },
        setShopifyEtlAppInfo: (state, action: PayloadAction<ShopifyEtlState['appInfo']>) => {
            return {
                ...state,
                appInfo: action.payload
            };
        },
        setShopifyEtlShopInfo: (state, action: PayloadAction<ShopifyEtlState['shopInfo']>) => {
            return {
                ...state,
                shopInfo: action.payload
            };
        },
        setShopifyEtlAccesScope: (state, action: PayloadAction<ShopifyEtlState['shopifyAccessScope']>) => {
            return {
                ...state,
                shopifyAccessScope: action.payload
            };
        },
        setShopifyAPIVersions: (state, action: PayloadAction<{ defaultApiVersion: string, apiVersions: string[] }>) => {
            return {
                ...state,
                defaultShopifyAPIVersion: action.payload.defaultApiVersion,
                shopifyAPIVersions: action.payload.apiVersions,
            };
        },
        setIsShopifyUninstalledState: (state) => {
            return {
                ...state,
                isShopifyUninstalled: true
            };
        },
        setMetaFieldOptionsState: (state, action: PayloadAction<MetaFieldOption[]>) => {
            return {
                ...state,
                metaFieldOptions: action.payload
            };
        },
        setVariantMetaFieldOptionsState: (state, action: PayloadAction<MetaFieldOption[]>) => {
            return {
                ...state,
                variantMetaFieldOption: action.payload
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
                case 'OPEN_STORE_DATA_ACCESS_DIALOG':
                    return {
                        ...state,
                        formState: {
                            ...state.formState,
                            openStoreDataAccessDialog: true
                        },
                    };
                case 'CLOSE_STORE_DATA_ACCESS_DIALOG':
                    return {
                        ...state,
                        formState: {
                            ...state.formState,
                            openStoreDataAccessDialog: false
                        },
                    };
                default:
                    return state;
            }
        }
    }
});

export const {
    setIsLoadingState,
    setShopifyEtlPublications,
    setShopifyEtlCircularLoading,
    setShopifyEtlDeltaCircularLoading,
    setShopifyEtlLocations,
    setShopifyEtlLocales,
    setShopifyEtlBlogs,
    setShopifyEtlAppInfo,
    setShopifyEtlShopInfo,
    setShopifyEtlAccesScope,
    setShopifyAPIVersions,
    setIsShopifyUninstalledState,
    setFormState,
    setMetaFieldOptionsState,
    setVariantMetaFieldOptionsState
} = shopifyEtlSlice.actions;

export default shopifyEtlSlice;
