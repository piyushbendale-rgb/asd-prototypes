// PROTOTYPE: new — the data the console's rule lists expect to be in the store. Same load as the console's
// rules-settings PageContent (categories, products, status, stats, brands, every rule list, the product
// search), minus the tabs and polling, so each rule type's own list works on its own page.
import { useEffect, useState } from 'react';
import { deleteWindowItem } from '@/store/windowStore';
import { RootState, useAppDispatch, useAppSelector, useSelectedWebsite } from '@/store';
import { toggleIsLoadingAction } from '@/store/personalization-settings/action';
import { getBoostRulesAction } from '@/store/personalization-settings-boost-rules/action';
import { getBrandRulesAction } from '@/store/personalization-settings-brand-rules/action';
import { getCategoryRulesAction } from '@/store/personalization-settings-category-rules/action';
import { getExcludedRulesAction } from '@/store/personalization-settings-global-exclusions/action';
import { getCategorySettingsAction } from '@/store/personalization-settings-category-settings/action';
import { getGeneratorSettingsAction } from '@/store/personalization-settings-generator-settings/action';
import { getContextualGroupsAction } from '@/store/personalization-settings-contextual-groupings/action';
import { getSimilarProductRulesAction } from '@/store/personalization-settings-similar-product-rules/action';
import { getCrossSellProductRulesAction } from '@/store/personalization-settings-cross-sell-product-rules/action';
import { getProductListAction, getTotalProductsAction } from '@/store/personalization-settings-product-list/action';
import {
    getExclusionStatsAction, getOverallStatsAction, getPersonalizationCategoriesAction, getPersonalizationSettingsBrandsAction,
    getPullSalesStatusAction, getSystemStatusAction
} from '@/store/boost-admin/action';

export const useRulesData = () => {
    const appDispatch = useAppDispatch();
    const selectedWebsite = useSelectedWebsite();
    const { isLoading: isFeaturePermissionLoading } = useAppSelector((state: RootState) => state.featurePermissionsState);
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        if (!selectedWebsite.siteId || isFeaturePermissionLoading) return;
        const load = async () => {
            await Promise.all([appDispatch(getPersonalizationCategoriesAction()), appDispatch(getTotalProductsAction())]);
            await Promise.all([
                appDispatch(getSystemStatusAction()),
                appDispatch(getOverallStatsAction()),
                appDispatch(getExclusionStatsAction()),
                appDispatch(getPersonalizationSettingsBrandsAction()),
                appDispatch(getPullSalesStatusAction()),
            ]);
            await Promise.all([
                appDispatch(getBoostRulesAction()),
                appDispatch(getBrandRulesAction()),
                appDispatch(getCategoryRulesAction()),
                appDispatch(getCategorySettingsAction()),
                appDispatch(getContextualGroupsAction()),
                appDispatch(getCrossSellProductRulesAction()),
                appDispatch(getGeneratorSettingsAction()),
                appDispatch(getExcludedRulesAction()),
                appDispatch(getSimilarProductRulesAction()),
            ]);
            appDispatch(toggleIsLoadingAction(false));
            appDispatch(getProductListAction(''));
            setIsLoaded(true);
        };
        load();
    }, [appDispatch, selectedWebsite, isFeaturePermissionLoading]);

    // Same cleanup as the console when leaving the rules screens.
    useEffect(() => () => {
        deleteWindowItem('personalizationProductLookupResults');
        deleteWindowItem('personalizationProductSearch');
        deleteWindowItem('personalizationSimilarRuleBuckets');
        deleteWindowItem('personalizationCrossSellRuleBuckets');
        deleteWindowItem('personalizationExcludedStatRows');
        deleteWindowItem('personalizationInactiveStatRows');
    }, []);

    return isLoaded;
};
