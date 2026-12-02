import { deleteWindowItem } from '@/store/windowStore';
import { getFieldStatsAction } from '@/store/fields/action';
import { BoostRule, FilterRule } from '@/models/EmailRecommendationProfiles';
import { PersonalizationEditorSettingsTypes } from '@/enums/personalization-editor-navigation-types';
import { resetSelectedProductAction, resetEmailRecommendationProductsStateAction } from '@/store/email-recommendation-products/action';
import { resetEmailRecommendationEditorState, setCustomDynamicSearchValue, setActiveSection, setAllowedFeatures, setTabValidationState, TabValidationState, EditorHeaderValues, setEditorHeaderValues, FEATURE_MAP } from '@/store/email-recommendation-editor/slice';

export const setActiveSectionAction = (section?: PersonalizationEditorSettingsTypes | null) =>
    (dispatch: any) => {
        dispatch(setActiveSection(section ?? null));
        section && dispatch(resetSelectedProductAction());
    };

export const setEditorHeaderValuesAction = (values: Partial<EditorHeaderValues>) =>
    (dispatch: any, getState: any) => {
        const { emailRecommendationEditorState: { editorHeaderValues } } = getState();
        const updatedValues = {
            ...editorHeaderValues,
            ...values,
        };
        dispatch(setEditorHeaderValues(updatedValues));
    };

export const setAllowedFeaturesAction = (
    recType: string,
    trendingType?: string | null
) =>
    (dispatch: any) => {
        const features: Record<string, boolean> = {};
        const suffix = trendingType;
        const featureKey = suffix ? `${recType}::${suffix}` : recType;
        const featureKeys = FEATURE_MAP[featureKey];
        featureKeys?.forEach(k => { features[k] = true; });
        dispatch(setAllowedFeatures(features));
    };

export const setTabValidationStateAction = (tabKey: keyof TabValidationState, value: boolean) =>
    (dispatch: any, getState: any) => {
        const { emailRecommendationEditorState: { tabValidationState } } = getState();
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

export const resetEmailRecommendationEditorStateAction = () =>
    (dispatch: any) => {
        dispatch(resetEmailRecommendationEditorState());
        dispatch(resetEmailRecommendationProductsStateAction());
        deleteWindowItem('emailRecommendationsRecommendedProducts');
        deleteWindowItem('emailRecommendationsSearchProducts');
        deleteWindowItem('emailRecommendationsFindProducts');
        deleteWindowItem('emailRecommendationsPinProducts');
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
            'layout': false,
        };

        if (
            hasTouchedError(errors.label, touched.label)
            || hasTouchedError(errors.bundleVersionId, touched.bundleVersionId)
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

        if (hasTouchedError(errors.presets?.brands, touched.presets?.brands)) {
            state['presets'] = true;
        }
        if (hasTouchedError(errors.presets?.categories, touched.presets?.categories)) {
            state['presets'] = true;
        }
        dispatch(setTabValidationState(state));
    };

export const setCustomDynamicSearchValueAction = (value: string) =>
    (dispatch: any) => {
        dispatch(setCustomDynamicSearchValue(value));
    };
