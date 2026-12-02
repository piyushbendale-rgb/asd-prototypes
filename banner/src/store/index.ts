import { enableMapSet } from 'immer';
import { logger } from 'redux-logger';
import reducer from '@/store/reducer';
import { PageState } from '@/store/page/slice';
import { FeedsState } from '@/store/feeds/slice';
import { UsersState } from '@/store/users/slice';
import { createWrapper } from 'next-redux-wrapper';
import { FieldsState } from '@/store/fields/slice';
import combinedReducer from '@/store/combinedReducer';
import { WebsitesState } from '@/store/websites/slice';
import { SnackbarState } from '@/store/snackbar/slice';
import { AppConfigState } from '@/store/app-config/slice';
import { getLocalStorageItem } from '@/utils/localStorage';
import { TranslationState } from '@/store/translations/slice';
import { Action, configureStore, ThunkAction } from '@reduxjs/toolkit';
import { FeaturePermissionsState } from '@/store/feature-permissions/slice';
import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux';
import { SearchConfigurationsState } from '@/store/search-configurations/slice';

const additonalMiddleware: Array<any> = [];

if (getLocalStorageItem('reduxLogging') === true) {
    additonalMiddleware.push(logger);
}

// Enable support for Map and Set in Redux state via Immer, by default Redux warns when dealing with non-serializable data
enableMapSet();
const makeStore = () =>
    configureStore({
        reducer: reducer,
        middleware: (getDefaultMiddleware) =>
            getDefaultMiddleware({
                serializableCheck: false
            })
                .concat(additonalMiddleware)
    });

export type Store = ReturnType<typeof makeStore>;
export type AppDispatch = Store['dispatch'];
export type RootState = ReturnType<typeof combinedReducer>;
export type AppThunk<ReturnType = void> = ThunkAction<ReturnType, RootState, unknown, Action<string>>;
export const wrapper = createWrapper<Store>(makeStore);
//Please use this throughout your app instead of plain `useDispatch` and `useSelector`
export const useAppDispatch: () => AppDispatch = useDispatch;
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
// Global selector for commonly/sitewide used states
export const useTranslation = (): TranslationState => useAppSelector((state: RootState) => state.translationState);
export const useAppConfig = (): AppConfigState => useAppSelector((state: RootState) => state.appConfigState);
export const useSnackbar = (): SnackbarState => useAppSelector((state: RootState) => state.snackbarState);
export const usePage = (): PageState => useAppSelector((state: RootState) => state.pageState);
export const useSelectedWebsite = (): WebsitesState['selectedWebsite'] => useAppSelector((state: RootState) => state.websitesState.selectedWebsite);
export const useFeaturePermissions = (): FeaturePermissionsState => useAppSelector((state: RootState) => state.featurePermissionsState);
export const useFeeds = (): FeedsState => useAppSelector((state: RootState) => state.feedsState);
export const useSearchConfigurations = (): SearchConfigurationsState => useAppSelector((state: RootState) => state.searchConfigurationsState);
export const useFields = (): FieldsState => useAppSelector((state: RootState) => state.fieldsState);
export const useUser = (): UsersState['currentUser'] => useAppSelector((state: RootState) => state.usersState.currentUser);
export const useUserOrgRoles = (): UsersState['orgLevelRoles'] => useAppSelector((state: RootState) => state.usersState.orgLevelRoles);
export const useUserSiteRoles = (): UsersState['siteLevelRoles'] => useAppSelector((state: RootState) => state.usersState.siteLevelRoles);
