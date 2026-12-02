import { AppThunk } from '@/store';
import { getWindowItem } from '@/store/windowStore';
import { AxiosError } from '@/services/api/http/types';
import { setShouldCreate } from '@/store/personalization-settings/slice';
import { PersonalizationCategories } from '@/models/PersonalizationCategories';
import { IgnoredCategories } from '@/models/PersonalizationSettingsCategorySettings';
import { handleErrorAction, handleSuccessAction } from '@/store/responseHandling/action';
import { initialSettings } from '@/store/personalization-settings-global-exclusions/slice';
import { setCategorySettings, setIgnoredCategories, setTableState } from '@/store/personalization-settings-category-settings/slice';
import { createCategorySettingsSettings, getCategorySettingsSettings, updateCategorySettingsSettings } from '@/services/api/personalization-settings-category-settings';

const getCategorySettings = (ignoredCategories: IgnoredCategories): PersonalizationCategories[] => {
    // Category metadata is loaded into this shared cache before this field is requested.
    const categories = getWindowItem('personalizationCategories') ?? [];
    return categories.map((category: PersonalizationCategories) => ({
        ...category,
        ignored: ignoredCategories.categoryIds.includes(category.categoryId)
    }));
};

const setCategorySettingsDataAction = (ignoredCategories: IgnoredCategories): AppThunk =>
    dispatch => {
        dispatch(setIgnoredCategories(ignoredCategories));
        dispatch(setCategorySettings(getCategorySettings(ignoredCategories)));
    };

export const getCategorySettingsAction = (): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } }, personalizationSettingsCategorySettingsState: { fieldMasking } } = getState();
        try {
            const response = await getCategorySettingsSettings(siteId, fieldMasking.read);
            if (response.status === 200) {
                dispatch(setShouldCreate(false));
                dispatch(setCategorySettingsDataAction(response.data.ignoredCategories ?? initialSettings.ignoredCategories));
            }
        } catch (err) {
            if ((err as AxiosError).response?.status === 404) {
                dispatch(setShouldCreate(true));
                dispatch(setCategorySettings(getCategorySettings(initialSettings.ignoredCategories)));
            } else {
                dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
            }
        }
    };

export const createOrUpdateCategorySettingsAction = (ignoredCategories: IgnoredCategories): AppThunk =>
    async (dispatch, getState) => {
        const {
            websitesState: { selectedWebsite: { siteId } },
            translationState: { translations },
            personalizationRulesSettingsState: { shouldCreate },
            personalizationSettingsCategorySettingsState: { fieldMasking, ignoredCategories: currentIgnoredCategories }
        } = getState();
        // TODO(temp): bridge for the shared personalizationSettings document — see
        // personalization-settings-boost-rules/action.ts for the full explanation. Drop the
        // `&& shouldCreate` check once each resource fetches on its own route/mount.
        const isCreate = currentIgnoredCategories === null && shouldCreate;
        try {
            const response = isCreate
                ? await createCategorySettingsSettings(siteId, { ignoredCategories })
                : await updateCategorySettingsSettings(siteId, { ignoredCategories }, fieldMasking.update);
            if (response.status === 200) {
                dispatch(setShouldCreate(false));
                dispatch(setCategorySettingsDataAction(response.data.ignoredCategories));
                dispatch(handleSuccessAction({ messages: [translations.personalizationSettings!.settingsUpdatedSnackbarSuccessLabel] }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, throwError: true }));
        }
    };

export const setTableStateAction = (
    activeId: number | string | null,
    pagination: { pageIndex: number; pageSize: number } | null,
    sorting: Array<{ desc: boolean; id: string }> | null
): AppThunk =>
    dispatch => dispatch(setTableState({ activeId, pagination, sorting }));
