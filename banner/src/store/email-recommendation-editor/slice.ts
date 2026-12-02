import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { PersonalizationEditorSettingsTypes } from '@/enums/personalization-editor-navigation-types';

export const FEATURE_MAP: Record<string, readonly string[]> = {
    'cross-sell': [
        'details',
        'layout',
        'precision',
        'filters',
        'pins',
        'presets',
        'presets-blocked-items',
        'show-preview',
    ],

    'cart-cross-sell': [
        'details',
        'layout',
        'precision',
        'filters',
        'pins',
        'presets',
        'presets-blocked-items',
        'show-preview',
    ],

    'session': [
        'details',
        'layout',
        'filters',
        'presets',
        'presets-blocked-items',
        'show-preview',
    ],

    'hand-picked': [
        'details',
        'layout',
        'pins',
        'show-preview',
    ],

    'recently-viewed': [
        'details',
        'layout',
    ],

    'bundle': [
        'details',
        'layout',
        'filters',
        'pins',
        'presets',
        'presets-blocked-items',
        'show-preview',
    ],

    'personal': [
        'details',
        'layout',
        'filters',
        'pins',
        'presets',
        'presets-blocked-items',
        'show-preview',
    ],

    'similar': [
        'details',
        'layout',
        'filters',
        'pins',
        'presets',
        'presets-blocked-items',
        'show-preview',
    ],

    // Trending Type
    'trending::site': [
        'details',
        'layout',
        'filters',
        'pins',
        'presets',
        'presets-blocked-items',
        'show-preview',
    ],

    'trending::category': [
        'details',
        'layout',
        'filters',
        'pins',
        'presets',
        'presets-categories',
        'presets-blocked-items',
        'show-preview',
    ],

    'trending::brand': [
        'details',
        'layout',
        'filters',
        'pins',
        'presets',
        'presets-brands',
        'presets-blocked-items',
        'show-preview',
    ],

    // Custom Type
    'custom': [
        'details',
        'layout',
        'filters',
        'pins',
        'presets',
        'presets-blocked-items',
        'boosts',
        'show-preview'
    ],
};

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
    'layout': boolean;
};

export type EditorHeaderValues = {
    label: string;
    emailServiceProvider: string;
    campaignType: string;
    recType: string;
    trendingType: string;
};

interface EmailRecommendationEditorState {
    activeSection: PersonalizationEditorSettingsTypes | null;
    contentDrawerOpen: boolean;
    allowedFeatures: AllowedFeaturesState;
    tabValidationState: TabValidationState;
    customDynamicSearchValue: string;
    editorHeaderValues: EditorHeaderValues | null;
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
    'layout': false,
    'presets-dedupe': false,
    'presets-limit': false,
    'presets-categories': false,
    'presets-brands': false,
    'presets-search-term': false,
    'presets-blocked-items': false,
};

const initialState: EmailRecommendationEditorState = {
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
        'layout': false,
    },
    customDynamicSearchValue: '',
    editorHeaderValues: null,
};

const emailRecommendationEditorSlice = createSlice({
    name: 'emailRecommendationEditorState',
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
        resetEmailRecommendationEditorState: () => initialState,
    },
});

export const {
    setActiveSection,
    setAllowedFeatures,
    setTabValidationState,
    setCustomDynamicSearchValue,
    setEditorHeaderValues,
    resetEmailRecommendationEditorState,
} = emailRecommendationEditorSlice.actions;

export default emailRecommendationEditorSlice;
