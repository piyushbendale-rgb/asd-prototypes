import { AppThunk } from '@/store';
import { emitEvent } from '@/hooks/useEventBus';
import { handleErrorAction } from '@/store/responseHandling/action';
import { getConnectedMarketingAutomationProviders, getSegmentStats } from '@/services/api/boost-admin';
import { setActiveTabIndex, setIsLoadingState, setMarketingProviders, setMarketingProviderSegmentStats } from './slice';

export const setActiveTabIndexAction = (activeIndex?: number): AppThunk =>
    async (dispatch) => {
        const tabs = ['personalized-segments', 'messaging-recommendations'];
        const tabFromUrl = new URLSearchParams(window.location.search).get('tab');
        const indexFromUrl = tabs.indexOf(tabFromUrl || '');
        const finalIndex = activeIndex ?? (indexFromUrl !== -1 ? indexFromUrl : 0);

        dispatch(setActiveTabIndex(finalIndex));
        emitEvent('URL_QUERY_SET', { key: 'tab', value: tabs[finalIndex] });
    };

export const getMarketingProvidersAction = (): AppThunk =>
    async (dispatch, getState) => {
        try {
            const { websitesState: { selectedWebsite: { siteId } } } = getState();
            const response = await getConnectedMarketingAutomationProviders(siteId);
            if (response.status === 200) {
                await dispatch(setMarketingProviders(
                    Object.keys(response.data.providers).map((key) => ({
                        platform: key,
                        status: {
                            isConnected: response.data.providers[key].isConnected,
                            hasPlatformCustomerData: response.data.hasPlatformCustomerData,
                            hasBeaconLoginEvents: response.data.hasBeaconLoginEvents,
                            segmentDataUploaded: response.data.providers[key].segmentDataUploaded
                        },
                        stats: null
                    }))));
                dispatch(getMarketingProviderSegmentStatsAction(Object.keys(response.data.providers)));
            }
        }
        catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
    };

const getMarketingProviderSegmentStatsAction = (providers: string[]): AppThunk =>
    async (dispatch, getState) => {
        try {
            const { websitesState: { selectedWebsite: { siteId } } } = getState();
            const stats = await Promise.all(providers.map((provider) => {
                return getSegmentStats(siteId, provider);
            }));
            stats.forEach((stat, index) => {
                if (stat.status === 200) {
                    dispatch(setMarketingProviderSegmentStats(
                        {
                            platform: providers[index],
                            stats: stat.data
                        }
                    ));
                }
            });
        }
        catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
        finally {
            dispatch(setIsLoadingState(false));
        }
    };

