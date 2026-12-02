import { AppThunk } from '@/store';
import { getList as getFeedList } from '@/services/api/feeds';
import { SearchConfiguration } from '@/models/SearchConfigurations';
import SearchConfigurationName from '@/enums/search-configuration-name';
import SearchConfigurationType from '@/enums/search-configuration-type';
import { handleErrorAction, handleSuccessAction } from '@/store/responseHandling/action';
import { v0GetList as getList, v0Update as update, v0Create as create } from '@/services/api/search-configurations';
import { FormAction, setSearchConfigurations, setIsLoadingState, SearchConfigurationsState, setFormState } from '@/store/search-configurations/slice';

export const toggleIsLoadingAction = (isLoading: boolean) =>
    (dispatch: any) => {
        dispatch(setIsLoadingState(isLoading));
    };

export const setFormAction = (formAction: FormAction) =>
    (dispatch: any) => {
        dispatch(setFormState(formAction));
    };

export const getSearchConfigurationsAction = (): AppThunk =>
    async (dispatch, getState) => {
        try {
            const {
                websitesState: { selectedWebsite: { siteId } },
                feedsState: { cursorPaginationState: { pageSize, nextPageToken } }
            } = getState();
            const response = await getList(siteId);
            if (response.status === 200) {
                let data = response.data;
                const { feedsState: { firstFeed } } = getState();
                let effectiveFirstFeed = firstFeed;

                if (!firstFeed || Object.keys(firstFeed).length === 0) {
                    const feedResponse = await getFeedList(siteId, { pageSize, pageToken: nextPageToken });
                    if (feedResponse.status === 200) {
                        effectiveFirstFeed = feedResponse.data.feeds[0];
                    }
                }
                // If no configurations exist, create default
                if (data.length === 0) {
                    const defaultConfig = {
                        name: SearchConfigurationName.LANGUAGE,
                        type: SearchConfigurationType.INDEX,
                        feedId: effectiveFirstFeed?.id ?? 0,
                        value: 'en'
                    };
                    const createResponse = await create(siteId, defaultConfig);
                    if (createResponse.status === 200) {
                        data = [
                            {
                                ...defaultConfig,
                                ...(createResponse.data ?? {})
                            }
                        ];
                    }
                }

                const configs = data.reduce((acc, item) => {
                    acc[item.name] = item;
                    return acc;
                }, {} as SearchConfigurationsState['searchConfigurations']);

                dispatch(setSearchConfigurations(configs));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        } finally {
            dispatch(toggleIsLoadingAction(false));
        }
    };

export const createOrUpdateMultipleSearchConfigurationsAction = (
    configurations: Array<SearchConfiguration>,
    successMessage?: string,
    showSuccessSnackbar: boolean = true
): AppThunk =>
    async (dispatch, getState) => {
        try {
            const {
                websitesState: { selectedWebsite: { siteId } },
                translationState: { translations },
                searchConfigurationsState: { searchConfigurations },
            } = getState();

            const configurationsTobeCreated: Array<SearchConfiguration> =
                configurations.filter((config) => searchConfigurations?.[config.name] === undefined);
            const configurationsTobeUpdated: Array<SearchConfiguration> =
                configurations.filter((config) => searchConfigurations?.[config.name] !== undefined);
            // Create an array of promises for the SearchConfigurations
            const createConfigPromises = configurationsTobeCreated.map((config) => create(siteId, config));
            const updateConfigPromises = configurationsTobeUpdated.map((config) => update(siteId, config.name, config));

            await Promise.all([...createConfigPromises, ...updateConfigPromises]);
            await dispatch(getSearchConfigurationsAction());
            showSuccessSnackbar && dispatch(handleSuccessAction({
                messages: [successMessage || translations.advancedSettings!.createOrEditSearchConfigurationSnackbarCreateLabel]
            }));

        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
    };

