import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { PersonalizationEditorSettingsTypes } from '@/enums/personalization-editor-navigation-types';

export type AllowedFeaturesState = Record<string, boolean>;

export type TabValidationState = {
    'details': boolean;
    'precision': boolean;
    'boosts': boolean;
    'sorts': boolean;
    'filters': boolean;
    'presets': boolean;
    'pins': boolean;
    'banners': boolean;
};

export type EditorHeaderValues = {
    label: string;
    placement: string;
    recType: string;
    trendingType: string;
    customType: string;
};

export type IntegrationProfilePosition = 'first' | 'additional';

export type IntegrationInstructionsValues = {
    showInstructionsDialog: boolean;
    profilePosition: IntegrationProfilePosition | null;
    position: number | null;
    showScript: boolean;
};

interface BundleRecommendationEditorState {
    activeSection: PersonalizationEditorSettingsTypes | null;
    contentDrawerOpen: boolean;
    allowedFeatures: AllowedFeaturesState;
    tabValidationState: TabValidationState;
    customDynamicSearchValue: string;
    editorHeaderValues: EditorHeaderValues | null;
    integrationInstructions: IntegrationInstructionsValues;
}

export const ProfileFeatures = {
    'details': false,
    'precision': false,
    'boosts': false,
    'sorts': false,
    'filters': false,
    'presets': false,
    'pins': false,
    'banners': false,
    'presets-dedupe': false,
    'presets-limit': false,
    'presets-categories': false,
    'presets-brands': false,
    'presets-search-term': false,
    'presets-blocked-items': false,
};

const initialState: BundleRecommendationEditorState = {
    activeSection: PersonalizationEditorSettingsTypes.DETAILS,
    contentDrawerOpen: true,
    allowedFeatures: {},
    tabValidationState: {
        'details': false,
        'precision': false,
        'boosts': false,
        'sorts': false,
        'filters': false,
        'presets': false,
        'pins': false,
        'banners': false,
    },
    customDynamicSearchValue: '',
    editorHeaderValues: null,
    integrationInstructions: {
        showInstructionsDialog: false,
        profilePosition: null,
        position: null,
        showScript: false,
    },
};

const bundleRecommendationEditorSlice = createSlice({
    name: 'bundleRecommendationEditorState',
    initialState,
    reducers: {
        setActiveSection: (state, action: PayloadAction<PersonalizationEditorSettingsTypes | null>) => {
            return {
                ...state,
                activeSection: action.payload,
                contentDrawerOpen: action.payload ? true : false,
            };
        },
        setAllowedFeatures: (state, action: PayloadAction<AllowedFeaturesState>) => {
            return {
                ...state,
                allowedFeatures: action.payload,
            };
        },
        setTabValidationState: (state, action: PayloadAction<Partial<TabValidationState>>) => {
            return {
                ...state,
                tabValidationState: {
                    ...state.tabValidationState,
                    ...action.payload,
                },
            };
        },
        setCustomDynamicSearchValue: (state, action: PayloadAction<string>) => {
            return {
                ...state,
                customDynamicSearchValue: action.payload,
            };
        },
        setEditorHeaderValues: (state, action: PayloadAction<EditorHeaderValues | null>) => {
            return {
                ...state,
                editorHeaderValues: action.payload,
            };
        },
        setIntegrationInstructions: (state, action: PayloadAction<Partial<IntegrationInstructionsValues>>) => {
            return {
                ...state,
                integrationInstructions: {
                    ...state.integrationInstructions,
                    ...action.payload,
                },
            };
        },
        resetIntegrationInstructions: (state) => {
            return {
                ...state,
                integrationInstructions: initialState.integrationInstructions,
            };
        },
        resetBundleRecommendationEditorState: () => initialState,
    },
});

export const {
    setActiveSection,
    setAllowedFeatures,
    setTabValidationState,
    setCustomDynamicSearchValue,
    setEditorHeaderValues,
    resetBundleRecommendationEditorState,
    setIntegrationInstructions,
    resetIntegrationInstructions,
} = bundleRecommendationEditorSlice.actions;

export default bundleRecommendationEditorSlice;
