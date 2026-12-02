import { emitEvent } from '@/hooks/useEventBus';
import FeaturePermissionName from '@/enums/feature-permission-name';
import { setAdvancedSettingsActiveTabIndexState } from '@/store/advanced-settings/slice';

export const setAdvancedSettingsActiveTabIndexAction = (
    activeIndex?: number
) =>
    (dispatch: any, getState: any) => {
        const { featurePermissionsState: { featurePermissions } } = getState();
        const tabs = ['general-settings', 'display-settings'];
        if (featurePermissions[FeaturePermissionName.HYBRID_SEARCH_ENABLED]
            || featurePermissions[FeaturePermissionName.CONVERSATIONAL_SEARCH_ENABLED]) {
            tabs.push('hybrid-search');
        }
        const tabFromUrl = new URLSearchParams(window.location.search).get('tab');
        const indexFromUrl = tabs.indexOf(tabFromUrl || '');
        const finalIndex = activeIndex ?? (indexFromUrl !== -1 ? indexFromUrl : 0);
        dispatch(setAdvancedSettingsActiveTabIndexState(finalIndex));
        emitEvent('URL_QUERY_SET', { key: 'tab', value: tabs[finalIndex] });
    };
