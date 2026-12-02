import { Experiment } from '@/models/Experiment';
import { FormikErrors, FormikTouched } from 'formik';
import { CampaignStatus } from '@/enums/campaign-status';
import { CampaignTriggerType } from '@/enums/campaign-editor';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { ExperimentalFlagType } from '@/enums/experimental-flag-type';
import { CampaignPublishStatus } from '@/enums/campaigns-publish-status';
import { CopyCampaignPreviewDetail } from '@/models/CopyCampaignPreviewDetail';
import { CampaignEditorSettingsTypes } from '@/enums/campaign-editor-navigation-types';
import { AddedProducts, Campaign, ConflictError, RemoveProducts } from '@/models/Campaign';

type CampaignContextSelectFormType = 'campaign-select' | 'search' | 'category' | 'location' | 'segment' | 'landing';
export type CampaignProcessingAction =
    | { type: 'INITIALIZE'; percentage: number }
    | { type: 'CAMPAIGN_CREATION_SUCCESS'; percentage: number }
    | { type: 'CAMPAIGN_CREATION_FAILURE'; percentage: number }
    | { type: 'EXPERIMENT_CREATION_SUCCESS'; percentage: number }
    | { type: 'EXPERIMENT_CREATION_FAILURE'; percentage: number }
    | { type: 'EXPERIMENT_UPDATE_SUCCESS'; percentage: number }
    | { type: 'EXPERIMENT_UPDATE_FAILURE'; percentage: number }
    | { type: 'PUBLISH_SUCCESS'; percentage: number }
    | { type: 'PUBLISH_FAILURE'; percentage: number }
    | { type: 'TERMINATION_SUCCESS'; percentage: number }
    | { type: 'TERMINATION_FAILURE'; percentage: number };


export type EditorOperationType = 'INITIALISE' | 'CAMPAIGN' | 'CONTEXT' |
    'PERSONALIZATION' | 'EXPERIMENTS' | 'FILTERS' | 'BOOSTS' | 'BANNERS' | 'ADDED_PRODUCTS' |
    'REMOVED_PRODUCTS' | 'UNPIN_RULES' | 'SLOTS' | 'MISCELLANOUS';

export type ExperimentState = 'EMPTY' | 'UNSAVED' | 'LIVE' | 'DRAFT' | 'PARTIAL' | 'EXPIRED'
/*
  EMPTY    - No experiment has been created yet; we're working with a clean campaign.
  UNSAVED  - An experiment and its variations have been created locally but not yet saved to the DB.
  LIVE     - The experiment has been saved and made live (active in the system and saved in DB).
  DRAFT    - The experiment is saved in the DB but its start date is in the future.
  PARTIAL  - Only the experiment or only the variations have been saved (incomplete setup).
  EXPIRED  - The experiment's end date is in the past (endDate < now).
*/
export type EditorInitializationType = 'NORMAL_CREATE' | 'QUERIED_CREATE' | 'EDIT' | 'COPIED_CREATE' | 'CATEGORY_CREATE'
/*
  NORMAL_CREATE   - User is creating a new campaign via the standard "Create" button.
  QUERIED_CREATE  - Editor is initialized with a search query passed via the URL
  EDIT            - Editor is opened to modify an existing campaign, usually via a route like ?edit=:id.
  COPIED_CREATE   - A new campaign is being created as a copy of an existing one.
  CATEGORY_CREATE -  Editor is initialized with a category passed via the URL
*/
export type ExperimentChangeAction = 'UPDATE_END_DATE' | 'TERMINATE' | 'NO_ACTION'
/*
  UPDATE_END_DATE - Used when the experiment is live and we only want to update its end date.
                    This can be triggered from the UI or programmatically, and only updates the existing experiment.
  TERMINATE       - Used when we want to manually terminate (end) a running experiment.
  NO_ACTION       - Default state when no change is being made to the experiment.
*/

// For locking Ui elements in editor. 
export type LockMode = 'LOCK_ALL' | 'NO_LOCK' | 'PARTIAL_LOCK' | 'LOCK_EXCEPT_SLOTS'

export const CampaignFeatures = {
    'context': false,
    'banners': false,
    'campaign': false,
    'schedule': false,
    'personalization': false,
    'pages': false,
    'edit-lp-tag': false,
    'edit-lp-query': false,
    'edit-tag': false,
    'segment': false,
    'edit-location': false,
    'experiments': false,
    'location': false,
    'boosts': false,
    'inline-content': false,
    'landing-page': false,
    'remove-products': false,
    'bulk-import': false,
    'variants': false,
    'filters': false,
    'products': false,
    'pins': false,
    'slots': false,
};

export const productFields = {
    id: 'text',
    uid: 'text',
    groupId: 'text',
    sku: 'text',
    name: 'name',
    brand: 'text',
    url: 'text',
    addToCartUrl: 'text',
    price: 'float',
    msrp: 'float',
    imageUrl: 'text',
    thumbnailImageUrl: 'text',
    description: 'description',
    popularity: 'integer',
    inStock: 'integer',
    rating: 'float',
    ratingCount: 'integer',
    measurements: 'text',
    product_type_unigram: 'text',
    product_type_bigram: 'text',
    product_type_trigram: 'text',
};

export const MaxCampaignVariationsLimit = 5;

export type CampaignContextSelectFormData = {
    triggerType: CampaignTriggerType;
    triggers: {
        queries: Array<{ value: string, type: string }>,
        tags: Array<{ tag: string }>,
        locations: Array<{ id: number, subdivision: string, country: string }>,
        filters: Array<{ field: string, value: string }>,
    }
}

export type ChildCampaignEditorFormState = Omit<
    Campaign,
    'schedule'
    | 'title'
    | 'pinShift'
    | 'contexts'
    | 'triggers'
    | 'enabled'
    | 'triggerType'
    | 'startAt'
    | 'endAt'
>[];

type CampaignTypeSelectFormState = {
    openDialog: boolean;
    formType: CampaignContextSelectFormType;
    campaignContextSelectFormData: CampaignContextSelectFormData;
    edited: boolean;
    openDiscardDialog: boolean;
};

type CopyFormState = {
    openDialog: boolean;
    formType: 'create';
    edited: boolean;
    openDiscardDialog: boolean;
    openWebsiteChangeDialog: boolean;
    activeWebsite: {
        name: string,
        id: string
    }
}

export type CopyFormAction =
    { type: 'OPEN_COPY_FORM' }
    | { type: 'CLOSE_COPY_FORM' }
    | { type: 'OPEN_WEBSITE_CHANGE_DIALOG', activeWebsite: { name: string, id: string } }
    | { type: 'CLOSE_WEBSITE_CHANGE_DIALOG' }
    | { type: 'FORM_EDITED' }
    | { type: 'FORM_RESETED' }
    | { type: 'OPEN_DISCARD_DIALOG' }
    | { type: 'CLOSE_DISCARD_DIALOG' };

type EditorDialogState = {
    openDialog: boolean
};

type FormikSectionState<T> = {
    errors: FormikErrors<T>;
    touched: FormikTouched<T>;
};

export type CampaignEditorErrorState =
    | Record<CampaignEditorSettingsTypes, FormikSectionState<Campaign>>
    | Record<CampaignEditorSettingsTypes, FormikSectionState<Experiment>>;

export type CampaignEditorSectionErrorState =
    | {
        sectionType: CampaignEditorSettingsTypes;
        errors: FormikErrors<Campaign>;
        touched: FormikTouched<Campaign>;
    }
    | {
        sectionType: CampaignEditorSettingsTypes;
        errors: FormikErrors<Experiment>;
        touched: FormikTouched<Experiment>;
    };


export type CampaignTabValidation = {
    campaign: boolean;
    context: boolean;
    personalization: boolean;
    boosts: boolean;
    filters: boolean;
    variants: boolean;
    experiments: boolean;
    banners: boolean;
    products: boolean;
    pins: boolean;
    slots: boolean;
};

export type TabValidationState = {
    parentCampaign: CampaignTabValidation;
    childCampaigns: CampaignTabValidation[];
};

export type CampaignConflictErrorsState = Omit<ConflictError, 'triggerValue'>
    & { triggerValue: Campaign['triggers'][0]['data'] }

export type CampaignConflictsState = {
    conflict: boolean;
    conflictErrors?: CampaignConflictErrorsState[];
    globalCampaignConflict?: ConflictError
};

export type EditorDialogAction = { type: 'OPEN_EDITOR_DIALOG' } | { type: 'CLOSE_EDITOR_DIALOG' }

export type ChooseWinnerDialogAction = { type: 'OPEN_DIALOG' } | { type: 'CLOSE_DIALOG' };

export type SaveCampaignType = Omit<Campaign, 'addedProductIdsToSlotIndexMap' | 'addedProducts' | 'removedProducts' | 'removedProductIdsMap' | 'cursor'> & {
    addedProducts: AddedProducts[];
    removedProducts: RemoveProducts[];
};

export type CheckConflictType = Pick<Campaign, 'triggerType' | 'startAt' | 'endAt' | 'triggers'> & {
    campaignId?: number;
};

export type bannerDialogState = {
    formType: 'create' | 'edit';
    openDialog: boolean;
    currentBanner: Campaign['contents'][0] & { index: number } | null;
    previewOpenDialog: boolean
}

export type AllowedFeaturesState = Record<string, boolean>;

export type UiLockState = {
    campaign: boolean;
    personalization: boolean;
    context: boolean;
    boosts: boolean;
    filters: boolean;
    experiments: boolean;
    banners: boolean;
    products: boolean;
    pins: boolean;
    slots: boolean;
};

type UiLockType = 'experiment' | 'preview' | null;

export type SlotSelectionAction = { type: 'RESET_SLOT' }
    | { type: 'CREATE_SLOT', activeSlotIndex: number | null }
    | { type: 'EDIT_SLOT', activeSlotIndex: number | null }
    | { type: 'CONFIRM_SLOT' };

export const slotVariationsColors = ['#7B1FA2', '#689F38', '#0288D1', '#F57C00', '#C2185B'];

export type SlotSelectionPhase = 'SLOT_SELECTION_IN_PROGRESS' | 'SLOT_SELECTION_CONFIRMED';

export type SlotSelectionMode = 'create' | 'edit' | null;

export type SlotSelectionState = {
    mode: SlotSelectionMode;
    activeSlotIndex: number | null;
    phase: SlotSelectionPhase;
}

interface CampaignEditorState {
    missingData: {
        pinProducts: number[];
        removedProducts: number;
    },
    currentPage: number,
    tillPage: number,
    isLoading: boolean,
    openDiscardDialog: boolean;
    campaignTypeSelectFormState: CampaignTypeSelectFormState
    multiSiteCopyFormState: CopyFormState,
    copyFormState: CopyFormState,
    campaignProcessingState: CampaignProcessingAction;
    publishCheckCount: number;
    editorDialogState: EditorDialogState;
    chooseWinnerDialogState: { openDialog: boolean };
    activeSection: CampaignEditorSettingsTypes | null;
    contentDrawerOpen: boolean;
    tabValidationState: TabValidationState,
    currentCampaignIndex: number,
    parentCampaignEditorState: Campaign,
    campaignEditorErrorState: CampaignEditorErrorState,
    childCampaignEditorFormState: ChildCampaignEditorFormState,
    currentExperiment: Experiment | null;
    editorInitialized: boolean
    activeContextTab: number
    activeSearchContext: number
    bannerDialogState: bannerDialogState
    allowedFeatures: AllowedFeaturesState
    experimentLiveState: ExperimentState
    selectedWinnerScreen: boolean;
    uiLockState: UiLockState;
    uiLockType: UiLockType;
    previewBanner: boolean;
    previewCampaign: boolean;
    experimentOperationState: ExperimentChangeAction
    isSaving: boolean;
    currentCampaigns: Campaign | null;
    validateAllFields: boolean;
    publishStatus: CampaignPublishStatus;
    campaignStatus: CampaignStatus;
    editorRedirectBlocked: boolean;
    isRedirects: boolean;
    campaignConflicts: CampaignConflictsState;
    isRestrictedFeature: boolean;
    copyCampaignPreviewDetails: CopyCampaignPreviewDetail[];
    slotSelectionState: SlotSelectionState;
    productListLoading: boolean;
}

export type FormAction = { type: 'OPEN_CAMPAIGN_TYPE_FORM' }
    | { type: 'CLOSE_CAMPAIGN_TYPE_FORM' }
    | { type: 'SET_CAMPAIGN_FORM_TYPE', formType: CampaignContextSelectFormType }
    | { type: 'FORM_CAMPAIGN_TYPE_EDITED' }
    | { type: 'FORM_CAMPAIGN_TYPE_RESETED' }
    | { type: 'OPEN_CAMPAIGN_TYPE_DISCARD_DIALOG' }
    | { type: 'CLOSE_CAMPAIGN_TYPE_DISCARD_DIALOG' };

export type BannerFormAction =
    { type: 'OPEN_BANNER_CREATE_FORM' }
    | { type: 'OPEN_BANNER_EDIT_FORM', payload: bannerDialogState['currentBanner'] }
    | { type: 'OPEN_BANNER_PREVIEW_FORM', payload: bannerDialogState['currentBanner'] }
    | { type: 'CLOSE_BANNER_FORM' };

const initialState: CampaignEditorState = {
    missingData: {
        pinProducts: [],
        removedProducts: 0,
    },
    currentPage: 1,
    tillPage: 1,
    isLoading: true,
    isSaving: false,
    currentCampaigns: null,
    publishCheckCount: 0,
    editorDialogState: {
        openDialog: false
    },
    chooseWinnerDialogState: {
        openDialog: false,
    },
    copyFormState: {
        openDialog: false,
        formType: 'create',
        edited: false,
        openDiscardDialog: false,
        openWebsiteChangeDialog: false,
        activeWebsite: {
            name: '',
            id: ''
        }
    },
    multiSiteCopyFormState: {
        openDialog: false,
        formType: 'create',
        edited: false,
        openDiscardDialog: false,
        openWebsiteChangeDialog: false,
        activeWebsite: {
            name: '',
            id: ''
        }
    },
    activeSection: CampaignEditorSettingsTypes.CAMPAIGN,
    contentDrawerOpen: true,
    tabValidationState: {
        parentCampaign: {
            campaign: false,
            personalization: false,
            context: false,
            boosts: false,
            filters: false,
            variants: false,
            experiments: false,
            banners: false,
            products: false,
            pins: false,
            slots: false,
        },
        childCampaigns: [],
    },
    campaignEditorErrorState: {
        [CampaignEditorSettingsTypes.CAMPAIGN]: { errors: {}, touched: {} },
        [CampaignEditorSettingsTypes.PERSONALIZATION]: { errors: {}, touched: {} },
        [CampaignEditorSettingsTypes.CONTEXT]: { errors: {}, touched: {} },
        [CampaignEditorSettingsTypes.BOOSTS]: { errors: {}, touched: {} },
        [CampaignEditorSettingsTypes.FILTERS]: { errors: {}, touched: {} },
        [CampaignEditorSettingsTypes.EXPERIMENTS]: { errors: {}, touched: {} },
        [CampaignEditorSettingsTypes.BANNERS]: { errors: {}, touched: {} },
        [CampaignEditorSettingsTypes.PRODUCTS]: { errors: {}, touched: {} },
        [CampaignEditorSettingsTypes.PINS]: { errors: {}, touched: {} },
        [CampaignEditorSettingsTypes.SLOTS]: { errors: {}, touched: {} },
    },
    currentCampaignIndex: 0,
    experimentLiveState: 'EMPTY',
    parentCampaignEditorState: {
        id: null,
        title: '',
        pinShift: true,
        enabled: true,
        triggerType: '',
        personalized: false,
        startAt: '0001-01-01T00:00:00Z',
        endAt: '0001-01-01T00:00:00Z',
        updatedAt: new Date().toISOString(),
        facetOrder: [],
        boosts: [],
        boostsHash: '',
        slotPositionMap: {},
        addedProducts: [],
        addedProductIdsToSlotIndexMap: {},
        removedProducts: [],
        removedProductIdsMap: {},
        unpinningRules: [],
        triggers: [],
        contents: [],
        contexts: [],
        productRules: [],
        slots: [],
        abExperimentFlag: '',
        abParentCampaignId: 0,
        publishStatus: null,
        cursor: 0,
    },
    childCampaignEditorFormState: [],
    currentExperiment: null,
    openDiscardDialog: false,
    campaignTypeSelectFormState: {
        openDialog: false,
        formType: 'campaign-select',
        edited: false,
        openDiscardDialog: false,
        campaignContextSelectFormData: {
            triggerType: CampaignTriggerType.BLANK,
            triggers: {
                queries: [],
                tags: [],
                locations: [],
                filters: []
            }
        }
    },
    bannerDialogState: {
        formType: 'create',
        openDialog: false,
        previewOpenDialog: false,
        currentBanner: null
    },
    activeSearchContext: 0,
    editorInitialized: false,
    activeContextTab: 0,
    allowedFeatures: {},
    selectedWinnerScreen: false,
    uiLockState: {
        campaign: false,
        context: false,
        personalization: false,
        boosts: false,
        filters: false,
        experiments: false,
        banners: false,
        products: false,
        pins: false,
        slots: false,
    },
    uiLockType: null,
    previewBanner: true,
    previewCampaign: false,
    experimentOperationState: 'NO_ACTION',
    campaignProcessingState: {
        type: 'INITIALIZE',
        percentage: 0
    },
    validateAllFields: false,
    publishStatus: CampaignPublishStatus.UNPUBLISHED,
    campaignStatus: CampaignStatus.DRAFT,
    editorRedirectBlocked: false,
    isRedirects: false,
    campaignConflicts: { conflict: false },
    isRestrictedFeature: false,
    copyCampaignPreviewDetails: [],
    slotSelectionState: {
        mode: null,
        activeSlotIndex: null,
        phase: 'SLOT_SELECTION_IN_PROGRESS'
    },
    productListLoading: false
};

const campaignEditorSlice = createSlice({
    name: 'campaignEditorState',
    initialState,
    reducers: {
        setCurrentPageData: (state, action: PayloadAction<number>) => {
            return {
                ...state,
                currentPage: action.payload,
            };
        },
        setTillPageData: (state, action: PayloadAction<number>) => {
            return {
                ...state,
                tillPage: action.payload
            };
        },
        setMissingData: (state, action: PayloadAction<{ pinProducts: number[]; removedProducts: number }>) => {
            return {
                ...state,
                missingData: action.payload
            };
        },
        setIsLoadingState: (state, action: PayloadAction<boolean>) => {
            return {
                ...state,
                isLoading: action.payload
            };
        },
        setChildCampaignEditorForm: (state, action: PayloadAction<ChildCampaignEditorFormState>) => {
            return {
                ...state,
                childCampaignEditorFormState: action.payload,
            };
        },
        setChildCampaignEditorFormState: (state, action: PayloadAction<ChildCampaignEditorFormState[0]>) => {
            const updatedCampaigns = [...state.childCampaignEditorFormState];
            updatedCampaigns[state.currentCampaignIndex] = action.payload;

            return {
                ...state,
                childCampaignEditorFormState: updatedCampaigns,
            };
        },
        setParentCampaignEditorFormState: (state, action: PayloadAction<Campaign>) => {
            return {
                ...state,
                parentCampaignEditorState: action.payload,
            };
        },
        setCampaignVariation: (state, action: PayloadAction<Campaign>) => {
            return {
                ...state,
                childCampaignEditorFormState: {
                    ...state.childCampaignEditorFormState,
                    ...action.payload
                }
            };
        },
        setCampaignProcessingState: (state, action: PayloadAction<CampaignProcessingAction>) => {
            return {
                ...state,
                campaignProcessingState: action.payload
            };
        },
        setCurrentCampaignIndex: (state, action: PayloadAction<number>) => {
            return {
                ...state,
                currentCampaignIndex: action.payload,
                currentPage: 1,
                tillPage: 1
            };
        },
        setExperimentChangeState: (state, action: PayloadAction<ExperimentChangeAction>) => {
            return {
                ...state,
                experimentOperationState: action.payload
            };
        },
        setCurrentExperiment: (state, action: PayloadAction<Experiment | null>) => {
            return {
                ...state,
                currentExperiment: action.payload
            };
        },
        setUILockState: (state, action: PayloadAction<UiLockState>) => {
            return {
                ...state,
                uiLockState: {
                    ...state.uiLockState,
                    ...action.payload
                }
            };
        },
        setUILockTypeState: (state, action: PayloadAction<UiLockType>) => {
            return {
                ...state,
                uiLockType: action.payload
            };
        },
        setEditorInitialized: (state, action: PayloadAction<boolean>) => {
            return {
                ...state,
                editorInitialized: action.payload
            };
        },
        setWinnerSelectionScreen: (state, action: PayloadAction<boolean>) => {
            return {
                ...state,
                selectedWinnerScreen: action.payload
            };
        },
        setExperimentState: (state, action: PayloadAction<ExperimentState>) => {
            return {
                ...state,
                experimentLiveState: action.payload
            };
        },
        setActiveContextTab: (state, action: PayloadAction<number>) => {
            return {
                ...state,
                activeContextTab: action.payload
            };
        },
        setActiveSearchContext: (state, action: PayloadAction<number>) => {
            return {
                ...state,
                activeSearchContext: action.payload
            };
        },
        setAllowedFeatures: (state, action: PayloadAction<AllowedFeaturesState>) => {
            return {
                ...state,
                allowedFeatures: action.payload
            };
        },
        setCampaignPublishStatus: (state, action: PayloadAction<CampaignPublishStatus>) => {
            return {
                ...state,
                publishStatus: action.payload
            };
        },
        setPublishCheckCount: (state, action: PayloadAction<number>) => {
            return {
                ...state,
                publishCheckCount: action.payload
            };
        },
        setEditorRedirectBlocked: (state, action: PayloadAction<boolean>) => {
            return {
                ...state,
                editorRedirectBlocked: action.payload
            };
        },
        setIsRedirects: (state, action: PayloadAction<boolean>) => {
            return {
                ...state,
                isRedirects: action.payload
            };
        },
        setCampaignTypeSelectFormState: (state, action: PayloadAction<FormAction>) => {
            switch (action.payload.type) {
                case 'OPEN_CAMPAIGN_TYPE_FORM':
                    return {
                        ...state,
                        campaignTypeSelectFormState: {
                            ...state.campaignTypeSelectFormState,
                            openDialog: true,
                        }
                    };
                case 'SET_CAMPAIGN_FORM_TYPE':
                    return {
                        ...state,
                        campaignTypeSelectFormState: {
                            ...state.campaignTypeSelectFormState,
                            formType: action.payload.formType,
                            ...(action.payload.formType === 'campaign-select' ? {
                                campaignContextSelectFormData: {
                                    triggerType: CampaignTriggerType.BLANK,
                                    triggers: {
                                        queries: [],
                                        tags: [],
                                        locations: [],
                                        filters: []
                                    }
                                }
                            } : {})
                        }
                    };
                case 'CLOSE_CAMPAIGN_TYPE_FORM':
                    return {
                        ...state,
                        campaignTypeSelectFormState: {
                            ...state.campaignTypeSelectFormState,
                            openDialog: false,
                            formType: 'campaign-select',
                            edited: false,
                            openDiscardDialog: false,
                            campaignContextSelectFormData: {
                                triggerType: CampaignTriggerType.BLANK,
                                triggers: {
                                    queries: [],
                                    tags: [],
                                    locations: [],
                                    filters: []
                                }
                            }
                        }
                    };
                case 'FORM_CAMPAIGN_TYPE_EDITED':
                    return {
                        ...state,
                        campaignTypeSelectFormState: {
                            ...state.campaignTypeSelectFormState,
                            edited: true
                        }
                    };
                case 'FORM_CAMPAIGN_TYPE_RESETED':
                    return {
                        ...state,
                        campaignTypeSelectFormState: {
                            ...state.campaignTypeSelectFormState,
                            edited: false
                        }
                    };
                case 'OPEN_CAMPAIGN_TYPE_DISCARD_DIALOG':
                    return {
                        ...state,
                        campaignTypeSelectFormState: {
                            ...state.campaignTypeSelectFormState,
                            edited: true,
                            openDiscardDialog: true,
                        },
                    };
                case 'CLOSE_CAMPAIGN_TYPE_DISCARD_DIALOG':
                    return {
                        ...state,
                        campaignTypeSelectFormState: {
                            ...state.campaignTypeSelectFormState,
                            edited: true,
                            openDiscardDialog: false,
                        },
                    };
            }
        },
        setBannerFormState: (state, action: PayloadAction<BannerFormAction>) => {
            switch (action.payload.type) {
                case 'OPEN_BANNER_CREATE_FORM':
                    return {
                        ...state,
                        bannerDialogState: {
                            ...state.bannerDialogState,
                            formType: 'create',
                            openDialog: true,
                        }
                    };
                case 'OPEN_BANNER_EDIT_FORM':
                    return {
                        ...state,
                        bannerDialogState: {
                            ...state.bannerDialogState,
                            openDialog: true,
                            formType: 'edit',
                            currentBanner: action.payload.payload
                        }
                    };
                case 'OPEN_BANNER_PREVIEW_FORM':
                    return {
                        ...state,
                        bannerDialogState: {
                            ...state.bannerDialogState,
                            previewOpenDialog: true,
                            currentBanner: action.payload.payload
                        }
                    };
                case 'CLOSE_BANNER_FORM':
                    return {
                        ...state,
                        bannerDialogState: {
                            ...state.bannerDialogState,
                            openDialog: false,
                            previewOpenDialog: false,
                            currentBanner: null,
                        }
                    };
                default:
                    return state;
            }
        },
        setActiveSection: (state, action: PayloadAction<CampaignEditorSettingsTypes | null>) => {
            return {
                ...state,
                activeSection: action.payload,
                contentDrawerOpen: action.payload ? true : false,
            };
        },
        setTabValidationState: (state, action: PayloadAction<TabValidationState>) => {
            return {
                ...state,
                tabValidationState: {
                    ...state.tabValidationState,
                    ...action.payload
                }
            };
        },
        setCampaignEditorErrorState: (state, action: PayloadAction<CampaignEditorSectionErrorState>) => {
            const { sectionType, errors, touched } = action.payload;

            return {
                ...state,
                campaignEditorErrorState: {
                    ...state.campaignEditorErrorState,
                    [sectionType]: {
                        errors: errors,
                        touched: touched
                    },
                },
            };
        },
        setEditorDialogState: (state, action: PayloadAction<EditorDialogAction>) => {
            switch (action.payload.type) {
                case 'OPEN_EDITOR_DIALOG':
                    return {
                        ...state,
                        editorDialogState: {
                            ...state.editorDialogState,
                            openDialog: true
                        },
                    };
                case 'CLOSE_EDITOR_DIALOG':
                    return {
                        ...state,
                        editorDialogState: {
                            ...state.editorDialogState,
                            openDialog: false
                        }
                    };
                default:
                    return state;
            }
        },
        setChooseWinnerDialogState: (state, action: PayloadAction<ChooseWinnerDialogAction>) => {
            return {
                ...state,
                chooseWinnerDialogState: {
                    ...state.chooseWinnerDialogState,
                    openDialog: action.payload.type === 'OPEN_DIALOG',
                }
            };
        },
        setCampaignContextSelectFormData: (state, action: PayloadAction<CampaignContextSelectFormData>) => {
            return {
                ...state,
                campaignTypeSelectFormState: {
                    ...state.campaignTypeSelectFormState,
                    campaignContextSelectFormData: action.payload,
                    openDialog: false,
                    formType: 'campaign-select'
                }
            };
        },
        setCopyFormState: (state, action: PayloadAction<CopyFormAction>) => {
            switch (action.payload.type) {
                case 'OPEN_COPY_FORM':
                    return {
                        ...state,
                        copyFormState: {
                            ...state.copyFormState,
                            openDialog: true,
                        }
                    };
                case 'CLOSE_COPY_FORM':
                    return {
                        ...state,
                        copyFormState: {
                            ...state.copyFormState,
                            openDialog: false,
                            edited: false,
                            openDiscardDialog: false,
                        }
                    };
                case 'OPEN_WEBSITE_CHANGE_DIALOG':
                    return {
                        ...state,
                        copyFormState: {
                            ...state.copyFormState,
                            openWebsiteChangeDialog: true,
                            activeWebsite: {
                                name: action.payload.activeWebsite.name,
                                id: action.payload.activeWebsite.id
                            }
                        }
                    };
                case 'CLOSE_WEBSITE_CHANGE_DIALOG':
                    return {
                        ...state,
                        copyFormState: {
                            ...state.copyFormState,
                            openWebsiteChangeDialog: false,
                            activeWebsite: {
                                name: '',
                                id: ''
                            }
                        }
                    };
                case 'FORM_EDITED':
                    return {
                        ...state,
                        copyFormState: {
                            ...state.copyFormState,
                            edited: true
                        }
                    };
                case 'FORM_RESETED':
                    return {
                        ...state,
                        copyFormState: {
                            ...state.copyFormState,
                            edited: false,
                        }
                    };
                case 'OPEN_DISCARD_DIALOG':
                    return {
                        ...state,
                        copyFormState: {
                            ...state.copyFormState,
                            edited: true,
                            openDiscardDialog: true,
                        },
                    };
                case 'CLOSE_DISCARD_DIALOG':
                    return {
                        ...state,
                        copyFormState: {
                            ...state.copyFormState,
                            edited: true,
                            openDiscardDialog: false,
                        },
                    };
                default:
                    return state;
            }
        },
        setMultiSiteCopyFormState: (state, action: PayloadAction<CopyFormAction>) => {
            switch (action.payload.type) {
                case 'OPEN_COPY_FORM':
                    return {
                        ...state,
                        multiSiteCopyFormState: {
                            ...state.multiSiteCopyFormState,
                            openDialog: true,
                        }
                    };
                case 'CLOSE_COPY_FORM':
                    return {
                        ...state,
                        multiSiteCopyFormState: {
                            ...state.multiSiteCopyFormState,
                            openDialog: false,
                            edited: false,
                            openDiscardDialog: false,
                        }
                    };
                case 'OPEN_WEBSITE_CHANGE_DIALOG':
                    return {
                        ...state,
                        multiSiteCopyFormState: {
                            ...state.multiSiteCopyFormState,
                            openWebsiteChangeDialog: true,
                            activeWebsite: {
                                name: action.payload.activeWebsite.name,
                                id: action.payload.activeWebsite.id
                            }
                        }
                    };
                case 'CLOSE_WEBSITE_CHANGE_DIALOG':
                    return {
                        ...state,
                        multiSiteCopyFormState: {
                            ...state.multiSiteCopyFormState,
                            openWebsiteChangeDialog: false,
                            activeWebsite: {
                                name: '',
                                id: ''
                            }
                        }
                    };
                case 'FORM_EDITED':
                    return {
                        ...state,
                        multiSiteCopyFormState: {
                            ...state.multiSiteCopyFormState,
                            edited: true
                        }
                    };
                case 'FORM_RESETED':
                    return {
                        ...state,
                        multiSiteCopyFormState: {
                            ...state.multiSiteCopyFormState,
                            edited: false,
                        }
                    };
                case 'OPEN_DISCARD_DIALOG':
                    return {
                        ...state,
                        multiSiteCopyFormState: {
                            ...state.multiSiteCopyFormState,
                            edited: true,
                            openDiscardDialog: true,
                        },
                    };
                case 'CLOSE_DISCARD_DIALOG':
                    return {
                        ...state,
                        multiSiteCopyFormState: {
                            ...state.multiSiteCopyFormState,
                            edited: true,
                            openDiscardDialog: false,
                        },
                    };
                default:
                    return state;
            }
        },
        setPreviewBannerState: (state, action: PayloadAction<boolean>) => {
            return {
                ...state,
                previewBanner: action.payload
            };
        },
        setPreviewCampaignState: (state, action: PayloadAction<boolean>) => {
            return {
                ...state,
                previewCampaign: action.payload
            };
        },
        setIsSavingState: (state, action: PayloadAction<boolean>) => {
            return {
                ...state,
                isSaving: action.payload
            };
        },
        setCampaignStatus: (state, action: PayloadAction<CampaignStatus>) => {
            return {
                ...state,
                campaignStatus: action.payload
            };
        },
        setValidateAllFieldsState: (state, action: PayloadAction<boolean>) => {
            return {
                ...state,
                validateAllFields: action.payload
            };
        },
        setInitialCampaignEditorState: (
            state,
            action: PayloadAction<{
                parentCampaign: Campaign;
                childCampaigns: ChildCampaignEditorFormState;
                currentExperiment: Experiment;
                activeIndex: number;
            }>
        ) => {
            const { parentCampaign, childCampaigns, currentExperiment, activeIndex } = action.payload;

            return {
                ...state,
                parentCampaignEditorState: parentCampaign,
                childCampaignEditorFormState: childCampaigns,
                currentExperiment: currentExperiment,
                currentCampaignIndex: activeIndex,
            };
        },
        setResetGlobalCampaignEditorState: () => {
            return initialState;
        },
        setResetCampaignEditorState: (state) => {
            return {
                ...state,
                parentCampaignEditorState: {
                    ...state.parentCampaignEditorState,
                    abExperimentFlag: ExperimentalFlagType.EMPTY
                },
                childCampaignEditorFormState: [],
                currentCampaignIndex: 0,
                experimentLiveState: 'EMPTY',
                selectedWinnerScreen: false,
                experimentOperationState: 'NO_ACTION',
                currentExperiment: null,
                validateAllFields: false,
                uiLockState: {
                    ...state.uiLockState,
                    campaign: false,
                    context: false,
                    personalization: false,
                    boosts: false,
                    filters: false,
                    variants: false,
                    experiments: false,
                    banners: false,
                    products: false,
                    pins: false,
                    slots: false,
                },
                tabValidationState: {
                    parentCampaign: {
                        campaign: false,
                        personalization: false,
                        context: false,
                        boosts: false,
                        filters: false,
                        variants: false,
                        experiments: false,
                        banners: false,
                        products: false,
                        pins: false,
                        slots: false,
                    },
                    childCampaigns: [],
                },
                campaignEditorErrorState: {
                    [CampaignEditorSettingsTypes.CAMPAIGN]: { errors: {}, touched: {} },
                    [CampaignEditorSettingsTypes.PERSONALIZATION]: { errors: {}, touched: {} },
                    [CampaignEditorSettingsTypes.CONTEXT]: { errors: {}, touched: {} },
                    [CampaignEditorSettingsTypes.BOOSTS]: { errors: {}, touched: {} },
                    [CampaignEditorSettingsTypes.FILTERS]: { errors: {}, touched: {} },
                    [CampaignEditorSettingsTypes.EXPERIMENTS]: { errors: {}, touched: {} },
                    [CampaignEditorSettingsTypes.BANNERS]: { errors: {}, touched: {} },
                    [CampaignEditorSettingsTypes.PRODUCTS]: { errors: {}, touched: {} },
                    [CampaignEditorSettingsTypes.PINS]: { errors: {}, touched: {} },
                    [CampaignEditorSettingsTypes.SLOTS]: { errors: {}, touched: {} },
                },
                isURLInitialized: false,
                slotSelectionState: {
                    mode: null,
                    activeSlotIndex: null,
                    phase: 'SLOT_SELECTION_IN_PROGRESS'
                },
            };
        },
        setCampaignConflictsState: (state, action: PayloadAction<CampaignConflictsState>) => {
            return {
                ...state,
                campaignConflicts: action.payload
            };
        },
        setIsRestrictedFeature: (state, action: PayloadAction<boolean>) => {
            return {
                ...state,
                isRestrictedFeature: action.payload
            };
        },
        setCopyCampaignPreviewDetails: (state, action: PayloadAction<CopyCampaignPreviewDetail[]>) => {
            return {
                ...state,
                copyCampaignPreviewDetails: action.payload
            };
        },
        setSlotSelectionState: (state, action: PayloadAction<SlotSelectionAction>) => {
            switch (action.payload.type) {
                case 'RESET_SLOT':
                    return {
                        ...state,
                        slotSelectionState: {
                            mode: null,
                            activeSlotIndex: null,
                            phase: 'SLOT_SELECTION_IN_PROGRESS'
                        }
                    };
                case 'CREATE_SLOT':
                    return {
                        ...state,
                        slotSelectionState: {
                            mode: 'create',
                            activeSlotIndex: action.payload.activeSlotIndex,
                            phase: 'SLOT_SELECTION_IN_PROGRESS'
                        }
                    };

                case 'EDIT_SLOT':
                    return {
                        ...state,
                        slotSelectionState: {
                            mode: 'edit',
                            activeSlotIndex: action.payload.activeSlotIndex,
                            phase: 'SLOT_SELECTION_IN_PROGRESS'
                        }
                    };

                case 'CONFIRM_SLOT':
                    return {
                        ...state,
                        slotSelectionState: {
                            ...state.slotSelectionState,
                            phase: 'SLOT_SELECTION_CONFIRMED'
                        }
                    };
                default:
                    return state;
            }
        },
        setProductListLoadingState: (state, action: PayloadAction<boolean>) => {
            return {
                ...state,
                productListLoading: action.payload
            };
        }
    },
},
);

export const {
    setMissingData,
    setUILockState,
    setIsRedirects,
    setTillPageData,
    setActiveSection,
    setCopyFormState,
    setIsSavingState,
    setIsLoadingState,
    setCampaignStatus,
    setCurrentPageData,
    setBannerFormState,
    setAllowedFeatures,
    setExperimentState,
    setUILockTypeState,
    setActiveContextTab,
    setEditorDialogState,
    setEditorInitialized,
    setCurrentExperiment,
    setPublishCheckCount,
    setTabValidationState,
    setPreviewBannerState,
    setActiveSearchContext,
    setIsRestrictedFeature,
    setPreviewCampaignState,
    setCurrentCampaignIndex,
    setWinnerSelectionScreen,
    setCampaignPublishStatus,
    setEditorRedirectBlocked,
    setExperimentChangeState,
    setValidateAllFieldsState,
    setCampaignConflictsState,
    setMultiSiteCopyFormState,
    setChildCampaignEditorForm,
    setCampaignProcessingState,
    setChooseWinnerDialogState,
    setCampaignEditorErrorState,
    setResetCampaignEditorState,
    setCopyCampaignPreviewDetails,
    setInitialCampaignEditorState,
    setCampaignTypeSelectFormState,
    setChildCampaignEditorFormState,
    setCampaignContextSelectFormData,
    setParentCampaignEditorFormState,
    setResetGlobalCampaignEditorState,
    setSlotSelectionState,
    setProductListLoadingState
} = campaignEditorSlice.actions;


export default campaignEditorSlice;
