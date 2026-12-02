import { deleteWindowItem } from '@/store/windowStore';
import { getFieldStatsAction } from '@/store/fields/action';
import { BoostRule, FilterRule } from '@/models/SiteRecommendationProfiles';
import { PersonalizationEditorSettingsTypes } from '@/enums/personalization-editor-navigation-types';
import { resetSelectedProductAction, resetSiteRecommendationProductsStateAction } from '@/store/site-recommendation-products/action';
import { resetSiteRecommendationEditorState, setCustomDynamicSearchValue, setActiveSection, setAllowedFeatures, setTabValidationState, TabValidationState, setEditorHeaderValues, EditorHeaderValues, IntegrationInstructionsValues, setIntegrationInstructions, resetIntegrationInstructions } from '@/store/site-recommendation-editor/slice';

export const setActiveSectionAction = (section?: PersonalizationEditorSettingsTypes | null) =>
    (dispatch: any) => {
        dispatch(setActiveSection(section ?? null));
        section && dispatch(resetSelectedProductAction());
    };

export const setEditorHeaderValuesAction = (values: Partial<EditorHeaderValues>) =>
    (dispatch: any, getState: any) => {
        const { siteRecommendationEditorState: { editorHeaderValues } } = getState();
        const updatedValues = {
            ...editorHeaderValues,
            ...values,
        };
        dispatch(setEditorHeaderValues(updatedValues));
    };

export const setIntegrationInstructionsAction = (values: Partial<IntegrationInstructionsValues>) =>
    (dispatch: any) => {
        dispatch(setIntegrationInstructions(values));
    };

export const resetIntegrationInstructionsAction = () =>
    (dispatch: any) => {
        dispatch(resetIntegrationInstructions());
    };

export const setAllowedFeaturesAction = (
    recType: string,
    trendingType?: string | null,
    customType?: string | null,
) =>
    (dispatch: any) => {
        const features: Record<string, boolean> = {};
        const suffix = customType || trendingType;
        const featureKey = suffix ? `${recType}::${suffix}` : recType;

        const FEATURE_MAP: Record<string, readonly string[]> = {
            'cross-sell': ['details', 'precision', 'filters', 'pins', 'presets', 'presets-dedupe', 'presets-limit', 'presets-blocked-items', 'show-preview'],
            'similar': ['details', 'precision', 'filters', 'pins', 'presets', 'presets-dedupe', 'presets-limit', 'presets-blocked-items', 'show-preview'],
            'cart-cross-sell': ['details', 'precision', 'filters', 'pins', 'presets', 'presets-dedupe', 'presets-limit', 'presets-blocked-items', 'show-preview'],
            'personal': ['details', 'filters', 'pins', 'presets', 'presets-dedupe', 'presets-limit', 'presets-blocked-items', 'show-preview'],
            'session': ['details', 'filters', 'pins', 'presets', 'presets-dedupe', 'presets-limit', 'presets-blocked-items', 'show-preview'],
            'recently-viewed': ['details', 'presets', 'presets-limit'],
            'hand-picked': ['details', 'pins', 'show-preview'],
            'search-cross-sell': ['details', 'precision', 'filters', 'pins', 'presets', 'presets-dedupe', 'presets-limit', 'presets-blocked-items', 'show-preview'],
            // Trending Type
            'trending::site': ['details', 'filters', 'pins', 'presets', 'presets-dedupe', 'presets-limit', 'presets-blocked-items', 'show-preview'],
            'trending::category': ['details', 'filters', 'pins', 'presets', 'presets-dedupe', 'presets-limit', 'presets-categories', 'presets-blocked-items', 'show-preview'],
            'trending::brand': ['details', 'filters', 'pins', 'presets', 'presets-dedupe', 'presets-limit', 'presets-brands', 'presets-blocked-items', 'show-preview'],
            // Custom Type
            'custom::static': ['details', 'filters', 'pins', 'presets', 'presets-dedupe', 'presets-limit', 'presets-blocked-items', 'boosts', 'show-preview'],
            'custom::dynamic': ['details', 'filters', 'pins', 'presets', 'presets-dedupe', 'presets-limit', 'presets-search-term', 'presets-blocked-items', 'sorts', 'show-preview'],
        };

        const featureKeys = FEATURE_MAP[featureKey];
        featureKeys?.forEach(k => { features[k] = true; });
        dispatch(setAllowedFeatures(features));
    };

export const setTabValidationStateAction = (tabKey: keyof TabValidationState, value: boolean) =>
    (dispatch: any, getState: any) => {
        const { siteRecommendationEditorState: { tabValidationState } } = getState();
        dispatch(setTabValidationState({
            ...tabValidationState,
            [tabKey]: value,
        }));
    };

export const fetchMissingFieldStatsAction = (filterRules: FilterRule[], boostRules?: BoostRule[]) =>
    async (dispatch: any, getState: any) => {
        const { fieldsState: { fieldStats } } = getState();

        const allRules = [
            ...filterRules,
            ...(boostRules ?? []),
        ];

        const missingFields = allRules.filter(
            (rule) => rule?.field && !fieldStats[rule.field]
        );
        if (missingFields.length > 0) {
            await Promise.all(
                missingFields.map((rule) => dispatch(getFieldStatsAction(rule.field)))
            );
        }
    };

export const resetSiteRecommendationEditorStateAction = () =>
    (dispatch: any) => {
        dispatch(resetSiteRecommendationEditorState());
        dispatch(resetSiteRecommendationProductsStateAction());
        deleteWindowItem('siteRecommendationsRecommendedProducts');
        deleteWindowItem('siteRecommendationsSearchProducts');
        deleteWindowItem('siteRecommendationsFindProducts');
        deleteWindowItem('siteRecommendationsPinProducts');
    };

export const updateTabValidationStateAction = (
    errors: Record<string, any>,
    touched: Record<string, any>,
) =>
    (dispatch: any) => {
        const hasTouchedError = (errorValue: any, touchedValue: any): boolean => {
            if (!errorValue || !touchedValue) {
                return false;
            }

            if (Array.isArray(errorValue)) {
                if (!Array.isArray(touchedValue)) {
                    return false;
                }

                return errorValue.some((rule, index) => Boolean(rule) && Boolean(touchedValue[index]?.field));
            }

            if (typeof errorValue === 'object') {
                if (typeof touchedValue !== 'object') {
                    return false;
                }

                return Object.keys(errorValue).some((key) => Boolean(errorValue[key]) && Boolean(touchedValue[key]));
            }

            return true;
        };

        const state: TabValidationState = {
            'details': false,
            'precision': false,
            'boosts': false,
            'sorts': false,
            'filters': false,
            'presets': false,
            'pins': false,
            'banners': false,
        };

        if (
            hasTouchedError(errors.label, touched.label)
            || hasTouchedError(errors.bundleVersionId, touched.bundleVersionId)
            || hasTouchedError(errors.threshold, touched.threshold)
            || hasTouchedError(errors.params, touched.params)
        ) {
            state['details'] = true;
        }
        if (
            hasTouchedError(errors.presets?.limit, touched.presets?.limit)
            || hasTouchedError(errors.presets?.categories, touched.presets?.categories)
        ) {
            state['presets'] = true;
        }
        if (hasTouchedError(errors.boost?.rules, touched.boost?.rules)) {
            state['boosts'] = true;
            state['sorts'] = true;
        }
        if (hasTouchedError(errors.filter?.rules, touched.filter?.rules)) {
            state['filters'] = true;
        }
        if (hasTouchedError(errors.pinningRules, touched.pinningRules)) {
            state['pins'] = true;
        }
        dispatch(setTabValidationState(state));
    };

export const setCustomDynamicSearchValueAction = (value: string) =>
    (dispatch: any) => {
        dispatch(setCustomDynamicSearchValue(value));
    };
