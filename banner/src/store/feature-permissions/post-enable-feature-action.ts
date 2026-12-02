import { AppThunk } from '@/store';
import { handleErrorAction } from '@/store/responseHandling/action';
import SearchConfigurationName from '@/enums/search-configuration-name';
import SearchConfigurationType from '@/enums/search-configuration-type';
import { createOrUpdateMultipleSearchConfigurationsAction } from '@/store/search-configurations/action';

export const setDefaultHybridSearchValuesAction = (): AppThunk =>
    async (dispatch, getState) => {
        try {
            const { searchConfigurationsState: { searchConfigurations }, feedsState: { firstFeed } } = getState();
            if (!searchConfigurations?.[SearchConfigurationName.HYBRID_SEARCH_ZERO_RESULTS_ENABLED]
                && !searchConfigurations?.[SearchConfigurationName.HYBRID_SEARCH_QUERY_LENGTH]
                && !searchConfigurations?.[SearchConfigurationName.HYBRID_SEARCH_TRIGGER_KEYWORDS]
                && !searchConfigurations?.[SearchConfigurationName.HYBRID_SEARCH_SIMILARITY_SCORE_THRESHOLD]
                && !searchConfigurations?.[SearchConfigurationName.HYBRID_SEARCH_TOP_RESULTS]
            ) {
                await dispatch(createOrUpdateMultipleSearchConfigurationsAction([
                    {
                        name: SearchConfigurationName.HYBRID_SEARCH_ZERO_RESULTS_ENABLED,
                        value: '1',
                        type: SearchConfigurationType.SEARCH,
                        feedId: firstFeed.id ?? 0
                    },
                    {
                        name: SearchConfigurationName.HYBRID_SEARCH_QUERY_LENGTH,
                        value: '4',
                        type: SearchConfigurationType.SEARCH,
                        feedId: firstFeed.id ?? 0
                    },
                    {
                        name: SearchConfigurationName.HYBRID_SEARCH_TRIGGER_KEYWORDS,
                        value: JSON.stringify(['?', 'what', 'how', 'when', 'where', 'which']),
                        type: SearchConfigurationType.SEARCH,
                        feedId: firstFeed.id ?? 0
                    },
                    {
                        name: SearchConfigurationName.HYBRID_SEARCH_SIMILARITY_SCORE_THRESHOLD,
                        value: '0.8',
                        type: SearchConfigurationType.SEARCH,
                        feedId: firstFeed.id ?? 0
                    },
                    {
                        name: SearchConfigurationName.HYBRID_SEARCH_TOP_RESULTS,
                        value: '30',
                        type: SearchConfigurationType.SEARCH,
                        feedId: firstFeed.id ?? 0
                    },
                ], undefined, false));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
    };
