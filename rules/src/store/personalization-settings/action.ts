import { emitEvent } from '@/hooks/useEventBus';
import { setActiveTabIndex, setIsLoadingState } from '@/store/personalization-settings/slice';

// TODO: Only used for now since all UI is under one tab later can be removed
export const toggleIsLoadingAction = (isLoading: boolean) =>
    (dispatch: any) => {
        dispatch(setIsLoadingState(isLoading));
    };

export const setActiveTabIndexAction = (activeIndex?: number) =>
    (dispatch: any) => {
        const tabs = [
            'system-status',
            'global-rules',
            'similar-rules',
            'cross-sell-rules',
            'category-settings',
            'generator-settings'
        ];
        const tabFromUrl = new URLSearchParams(window.location.search).get('tab');
        const indexFromUrl = tabs.indexOf(tabFromUrl || '');
        const finalIndex = activeIndex ?? (indexFromUrl !== -1 ? indexFromUrl : 0);

        dispatch(setActiveTabIndex(finalIndex));
        emitEvent('URL_QUERY_SET', { key: 'tab', value: tabs[finalIndex] });
    };
