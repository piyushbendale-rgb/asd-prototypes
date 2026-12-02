import { Cluster } from '@/models/Cluster';
import { Website } from '@/models/Websites';
import CopySiteStep from '@/enums/copy-site';
import { WebsiteType } from '@/enums/websites-type';
import { JobStatusResponseSchema } from '@/dto/job-status';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { ClusterDesignations } from '@/models/ClusterDesignations';
import { SearchConfiguration } from '@/models/SearchConfigurations';
import { GetSearchSpringWebsiteInfoResponseSchema } from '@/dto/get-search-spring-website';

export type CopySiteConfigurationsState = {
    supportedClusters: Array<Cluster>;
    searchConfigurations: { [key: string]: SearchConfiguration };
    clusterDesignations: ClusterDesignations;
    selectedWebsite: Website
};

type TrackJobFormState = {
    openDialog: boolean;
    formType: 'create';
    edited: boolean;
    openDiscardDialog: boolean;
};

export type TrackJobFormAction = { type: 'OPEN_CREATE_FORM' }
    | { type: 'CLOSE_FORM' }
    | { type: 'FORM_EDITED' }
    | { type: 'FORM_RESETED' }
    | { type: 'OPEN_DISCARD_DIALOG' }
    | { type: 'CLOSE_DISCARD_DIALOG' };

type CopyWebsiteFormState = {
    openDialog: boolean;
    formType: 'create';
    edited: boolean;
    openDiscardDialog: boolean;
    step: CopySiteStep;
};

export type CopyWebsiteFormAction = { type: 'OPEN_CREATE_FORM' }
    | { type: 'CLOSE_FORM' }
    | { type: 'FORM_EDITED' }
    | { type: 'FORM_RESETED' }
    | { type: 'OPEN_DISCARD_DIALOG' }
    | { type: 'CLOSE_DISCARD_DIALOG' }
    | { type: 'SET_STEP', payload: CopySiteStep };

type MigrateWebsiteFormState = {
    openDialog: boolean;
    formType: 'create';
    edited: boolean;
    openDiscardDialog: boolean;
    step: CopySiteStep;
};

export type MigrateWebsiteFormAction = { type: 'OPEN_CREATE_FORM' }
    | { type: 'CLOSE_FORM' }
    | { type: 'FORM_EDITED' }
    | { type: 'FORM_RESETED' }
    | { type: 'OPEN_DISCARD_DIALOG' }
    | { type: 'CLOSE_DISCARD_DIALOG' }
    | { type: 'SET_STEP', payload: CopySiteStep };

type MerchandisingImportFormState = {
    openDialog: boolean;
    formType: 'create';
    edited: boolean;
    openDiscardDialog: boolean;
    step: CopySiteStep;
};

export type MerchandisingImportFormAction = { type: 'OPEN_CREATE_FORM' }
    | { type: 'CLOSE_FORM' }
    | { type: 'FORM_EDITED' }
    | { type: 'FORM_RESETED' }
    | { type: 'OPEN_DISCARD_DIALOG' }
    | { type: 'CLOSE_DISCARD_DIALOG' }
    | { type: 'SET_STEP', payload: CopySiteStep }

type copySiteState = {
    trackJobFormState: TrackJobFormState;
    copyWebsiteFormState: CopyWebsiteFormState;
    migrateWebsiteFormState: MigrateWebsiteFormState;
    merchandisingImportFormState: MerchandisingImportFormState;
    isCopySiteValidationLoading: boolean;
    isCopySiteValidationFailed: boolean;
    isMerchandisingImportLoading: boolean;
    isCopySiteLoading: boolean;
    isCopySiteJobIdLoading: boolean;
    siteConfigurations: CopySiteConfigurationsState;
    isSiteConfigurationsLoading: boolean;
    copySiteJobId: string;
    isCreateNewWebsite: boolean;
    searchSpringSelectedWebsiteInfo: GetSearchSpringWebsiteInfoResponseSchema | null;
    isSearchSpringWebsiteListLoading: boolean;
    trackJobData: JobStatusResponseSchema | null
}

const initialState: copySiteState = {
    trackJobFormState: {
        openDialog: false,
        formType: 'create',
        edited: false,
        openDiscardDialog: false
    },
    copyWebsiteFormState: {
        openDialog: false,
        formType: 'create',
        edited: false,
        openDiscardDialog: false,
        step: CopySiteStep.SITE_SELECTION
    },
    migrateWebsiteFormState: {
        openDialog: false,
        formType: 'create',
        edited: false,
        openDiscardDialog: false,
        step: CopySiteStep.SITE_SELECTION
    },
    merchandisingImportFormState: {
        openDialog: false,
        formType: 'create',
        edited: false,
        openDiscardDialog: false,
        step: CopySiteStep.SITE_SELECTION
    },
    isCopySiteValidationLoading: true,
    isCopySiteValidationFailed: false,
    isMerchandisingImportLoading: false,
    isCopySiteLoading: false,
    isCopySiteJobIdLoading: false,
    siteConfigurations: {
        supportedClusters: [],
        searchConfigurations: {},
        clusterDesignations: {} as ClusterDesignations,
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
            createdAt: ''
        },
    },
    isSiteConfigurationsLoading: false,
    copySiteJobId: '',
    isCreateNewWebsite: false,
    searchSpringSelectedWebsiteInfo: null,
    isSearchSpringWebsiteListLoading: true,
    trackJobData: null
};

const copySiteSlice = createSlice({
    name: 'copySiteState',
    initialState,
    reducers: {
        setTrackJobFormState: (state, action: PayloadAction<TrackJobFormAction>) => {
            switch (action.payload.type) {
                case 'OPEN_CREATE_FORM':
                    return {
                        ...state,
                        trackJobFormState: {
                            ...state.trackJobFormState,
                            openDialog: true,
                            formType: 'create'
                        }
                    };
                case 'CLOSE_FORM':
                    return {
                        ...state,
                        trackJobFormState: {
                            ...state.trackJobFormState,
                            openDialog: false,
                            edited: false,
                            openDiscardDialog: false,
                        }
                    };
                case 'FORM_EDITED':
                    return {
                        ...state,
                        trackJobFormState: {
                            ...state.trackJobFormState,
                            edited: true
                        }
                    };
                case 'FORM_RESETED':
                    return {
                        ...state,
                        trackJobFormState: {
                            ...state.trackJobFormState,
                            edited: false
                        }
                    };
                case 'OPEN_DISCARD_DIALOG':
                    return {
                        ...state,
                        trackJobFormState: {
                            ...state.trackJobFormState,
                            edited: true,
                            openDiscardDialog: true,
                        },
                    };
                case 'CLOSE_DISCARD_DIALOG':
                    return {
                        ...state,
                        trackJobFormState: {
                            ...state.trackJobFormState,
                            edited: true,
                            openDiscardDialog: false,
                        },
                    };
                default:
                    return state;
            }
        },
        setCopyWebsiteFormState: (state, action: PayloadAction<CopyWebsiteFormAction>) => {
            switch (action.payload.type) {
                case 'OPEN_CREATE_FORM':
                    return {
                        ...state,
                        copyWebsiteFormState: {
                            ...state.copyWebsiteFormState,
                            openDialog: true,
                            formType: 'create'
                        }
                    };
                case 'CLOSE_FORM':
                    return {
                        ...state,
                        copyWebsiteFormState: {
                            ...state.copyWebsiteFormState,
                            openDialog: false,
                            edited: false,
                            openDiscardDialog: false,
                            step: CopySiteStep.SITE_SELECTION
                        }
                    };
                case 'FORM_EDITED':
                    return {
                        ...state,
                        copyWebsiteFormState: {
                            ...state.copyWebsiteFormState,
                            edited: true
                        }
                    };
                case 'FORM_RESETED':
                    return {
                        ...state,
                        copyWebsiteFormState: {
                            ...state.copyWebsiteFormState,
                            edited: false
                        }
                    };
                case 'OPEN_DISCARD_DIALOG':
                    return {
                        ...state,
                        copyWebsiteFormState: {
                            ...state.copyWebsiteFormState,
                            edited: true,
                            openDiscardDialog: true,
                        },
                    };
                case 'CLOSE_DISCARD_DIALOG':
                    return {
                        ...state,
                        copyWebsiteFormState: {
                            ...state.copyWebsiteFormState,
                            edited: true,
                            openDiscardDialog: false
                        },
                    };
                case 'SET_STEP':
                    return {
                        ...state,
                        copyWebsiteFormState: {
                            ...state.copyWebsiteFormState,
                            step: action.payload.payload
                        }
                    };
                default:
                    return state;
            }
        },
        setMigrateWebsiteFormState: (state, action: PayloadAction<MigrateWebsiteFormAction>) => {
            switch (action.payload.type) {
                case 'OPEN_CREATE_FORM':
                    return {
                        ...state,
                        migrateWebsiteFormState: {
                            ...state.migrateWebsiteFormState,
                            openDialog: true,
                            formType: 'create'
                        }
                    };
                case 'CLOSE_FORM':
                    return {
                        ...state,
                        migrateWebsiteFormState: {
                            ...state.migrateWebsiteFormState,
                            openDialog: false,
                            edited: false,
                            openDiscardDialog: false,
                            step: CopySiteStep.SITE_SELECTION
                        }
                    };
                case 'FORM_EDITED':
                    return {
                        ...state,
                        migrateWebsiteFormState: {
                            ...state.migrateWebsiteFormState,
                            edited: true
                        }
                    };
                case 'FORM_RESETED':
                    return {
                        ...state,
                        migrateWebsiteFormState: {
                            ...state.migrateWebsiteFormState,
                            edited: false
                        }
                    };
                case 'OPEN_DISCARD_DIALOG':
                    return {
                        ...state,
                        migrateWebsiteFormState: {
                            ...state.migrateWebsiteFormState,
                            edited: true,
                            openDiscardDialog: true,
                        },
                    };
                case 'CLOSE_DISCARD_DIALOG':
                    return {
                        ...state,
                        migrateWebsiteFormState: {
                            ...state.migrateWebsiteFormState,
                            edited: true,
                            openDiscardDialog: false
                        },
                    };
                case 'SET_STEP':
                    return {
                        ...state,
                        migrateWebsiteFormState: {
                            ...state.migrateWebsiteFormState,
                            step: action.payload.payload
                        }
                    };
                default:
                    return state;
            }
        },
        setMerchandisingImportFormState: (state, action: PayloadAction<MerchandisingImportFormAction>) => {
            switch (action.payload.type) {
                case 'OPEN_CREATE_FORM':
                    return {
                        ...state,
                        merchandisingImportFormState: {
                            ...state.merchandisingImportFormState,
                            openDialog: true,
                            formType: 'create'
                        }
                    };
                case 'CLOSE_FORM':
                    return {
                        ...state,
                        merchandisingImportFormState: {
                            ...state.merchandisingImportFormState,
                            openDialog: false,
                            edited: false,
                            openDiscardDialog: false,
                            step: CopySiteStep.SITE_SELECTION
                        }
                    };
                case 'FORM_EDITED':
                    return {
                        ...state,
                        merchandisingImportFormState: {
                            ...state.merchandisingImportFormState,
                            edited: true
                        }
                    };
                case 'FORM_RESETED':
                    return {
                        ...state,
                        merchandisingImportFormState: {
                            ...state.merchandisingImportFormState,
                            edited: false
                        }
                    };
                case 'OPEN_DISCARD_DIALOG':
                    return {
                        ...state,
                        merchandisingImportFormState: {
                            ...state.merchandisingImportFormState,
                            edited: true,
                            openDiscardDialog: true,
                        },
                    };
                case 'CLOSE_DISCARD_DIALOG':
                    return {
                        ...state,
                        merchandisingImportFormState: {
                            ...state.merchandisingImportFormState,
                            edited: true,
                            openDiscardDialog: false
                        },
                    };
                case 'SET_STEP':
                    return {
                        ...state,
                        merchandisingImportFormState: {
                            ...state.merchandisingImportFormState,
                            step: action.payload.payload
                        }
                    };
                default:
                    return state;
            }
        },
        setIsCopySiteValidationLoading: (state, action: PayloadAction<boolean>) => {
            return {
                ...state,
                isCopySiteValidationLoading: action.payload
            };
        },
        setIsCopySiteValidationFailed: (state, action: PayloadAction<boolean>) => {
            return {
                ...state,
                isCopySiteValidationFailed: action.payload
            };
        },
        setIsMerchandisingImportLoading: (state, action: PayloadAction<boolean>) => {
            return {
                ...state,
                isMerchandisingImportLoading: action.payload
            };
        },
        setIsCopySiteLoading: (state, action: PayloadAction<boolean>) => {
            return {
                ...state,
                isCopySiteLoading: action.payload
            };
        },
        setIsCopySiteJobIdLoading: (state, action: PayloadAction<boolean>) => {
            return {
                ...state,
                isCopySiteJobIdLoading: action.payload
            };
        },
        setCopySiteJobId: (state, action: PayloadAction<string>) => {
            return {
                ...state,
                copySiteJobId: action.payload
            };
        },
        setIsCreateNewWebsite: (state, action: PayloadAction<boolean>) => {
            return {
                ...state,
                isCreateNewWebsite: action.payload
            };
        },
        setSupportedClusters: (state, action: PayloadAction<Array<Cluster>>) => {
            return {
                ...state,
                siteConfigurations: {
                    ...state.siteConfigurations,
                    supportedClusters: action.payload,
                },
            };
        },
        setCopySiteSearchConfigurations: (state, action: PayloadAction<CopySiteConfigurationsState['searchConfigurations']>) => {
            return {
                ...state,
                siteConfigurations: {
                    ...state.siteConfigurations,
                    searchConfigurations: action.payload,
                },
            };
        },
        setClusterDesignations: (state, action: PayloadAction<ClusterDesignations>) => {
            return {
                ...state,
                siteConfigurations: {
                    ...state.siteConfigurations,
                    clusterDesignations: action.payload,
                },
            };
        },
        setIsSiteConfigurationsLoading: (state, action: PayloadAction<boolean>) => {
            return {
                ...state,
                isSiteConfigurationsLoading: action.payload
            };
        },
        setSelectedWebsite: (state, action: PayloadAction<Website>) => {
            return {
                ...state,
                siteConfigurations: {
                    ...state.siteConfigurations,
                    selectedWebsite: action.payload,
                }
            };
        },
        getSearchSpringSelectedWebsiteInfo: (state, action: PayloadAction<GetSearchSpringWebsiteInfoResponseSchema>) => {
            return {
                ...state,
                searchSpringSelectedWebsiteInfo: action.payload
            };
        },
        setIsSearchSpringWebsiteListLoading: (state, action: PayloadAction<boolean>) => {
            return {
                ...state,
                isSearchSpringWebsiteListLoading: action.payload
            };
        },
        setTrackJobData: (state, action: PayloadAction<JobStatusResponseSchema>) => {
            return {
                ...state,
                trackJobData: action.payload
            };
        },
    }
});

export const {
    setCopyWebsiteFormState,
    setTrackJobFormState,
    setIsCopySiteValidationLoading,
    setIsCopySiteValidationFailed,
    setIsMerchandisingImportLoading,
    setIsCopySiteLoading,
    setMigrateWebsiteFormState,
    setMerchandisingImportFormState,
    setIsCopySiteJobIdLoading,
    setSupportedClusters,
    setCopySiteSearchConfigurations,
    setClusterDesignations,
    setIsSiteConfigurationsLoading,
    setSelectedWebsite,
    setCopySiteJobId,
    setIsCreateNewWebsite,
    getSearchSpringSelectedWebsiteInfo,
    setIsSearchSpringWebsiteListLoading,
    setTrackJobData
} = copySiteSlice.actions;

export default copySiteSlice;
