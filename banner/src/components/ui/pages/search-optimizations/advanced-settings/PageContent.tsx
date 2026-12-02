import { useEffect } from 'react';
import theme from '@/components/theme';
import { isEmpty } from '@/utils/object';
import useUrlQueryUpdate from '@/hooks/useUrlQueryUpdate';
import FeaturePermissionName from '@/enums/feature-permission-name';
import Tab from '@/components/ui/common/elements/navigation/Tabs/Tab';
import Tabs from '@/components/ui/common/elements/navigation/Tabs/Index';
import { getSearchSettingsAction } from '@/store/search-settings/action';
import TabPanel from '@/components/ui/common/elements/navigation/Tabs/TabPanel';
import PageContentLayout from '@/components/ui/common/page-content-layout/Index';
import { setAdvancedSettingsActiveTabIndexAction } from '@/store/advanced-settings/action';
import HybridSearchForm from '@/components/ui/pages/search-optimizations/advanced-settings/HybridSearchForm';
import DisplaySettingsForm from '@/components/ui/pages/search-optimizations/advanced-settings/DisplaySettingsForm';
import AdvancedSettingsForm from '@/components/ui/pages/search-optimizations/advanced-settings/AdvancedSettingsForm';
import { SubSectiontabs } from '@/components/ui/pages/search-optimizations/advanced-settings/styles/PageContent.style';
import AdvancedSettingsSkeleton from '@/components/ui/pages/search-optimizations/advanced-settings/AdvancedSettingsSkeleton';
import { RootState, useAppDispatch, useAppSelector, useFeaturePermissions, useFeeds, useSearchConfigurations, useSelectedWebsite, useTranslation } from '@/store';

const PageContent = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const selectedWebsite = useSelectedWebsite();
    const { isLoading: isFeedsLoading } = useFeeds();
    const { isLoading: isFeaturePermissionsLoading, featurePermissions } = useFeaturePermissions();
    const { isLoading: isSearchConfigurationsLoading } = useSearchConfigurations();
    const { isLoading: isSearchSettingsLoading } = useAppSelector((state: RootState) => state.searchSettingsState);
    const { advancedSettingsActiveTabIndex } = useAppSelector((state: RootState) => state.advancedSettingsState);

    useUrlQueryUpdate();

    useEffect(() => {
        if (selectedWebsite.siteId && !isEmpty(featurePermissions)) {
            appDispatch(getSearchSettingsAction());
            appDispatch(setAdvancedSettingsActiveTabIndexAction());
        }
    }, [appDispatch, selectedWebsite, featurePermissions]);

    const handleChange = (_event: React.SyntheticEvent, newValue: number) => {
        appDispatch(setAdvancedSettingsActiveTabIndexAction(newValue));
    };
    const showHybridSearchTab = featurePermissions[FeaturePermissionName.HYBRID_SEARCH_ENABLED]
        || featurePermissions[FeaturePermissionName.CONVERSATIONAL_SEARCH_ENABLED];

    return (
        <PageContentLayout>
            <AdvancedSettingsSkeleton
                loading={
                    isSearchConfigurationsLoading
                    || isFeaturePermissionsLoading
                    || isFeedsLoading
                    || isSearchSettingsLoading
                }>
                <SubSectiontabs>
                    <Tabs
                        sx={{ borderBottom: `1px solid ${theme.palette.athos.custom07}` }}
                        value={advancedSettingsActiveTabIndex}
                        onChange={handleChange}
                    >
                        <Tab label={translations.advancedSettings!.generalSettingsTabTitle} />
                        <Tab label={translations.advancedSettings!.displaySettingsTabTitle} />
                        {showHybridSearchTab
                            && <Tab data-automationtestid='tab-menu-3' label={translations.advancedSettings!.hybridSearchTabTitle} />
                        }
                    </Tabs>
                    <TabPanel value={advancedSettingsActiveTabIndex} index={0}>
                        <AdvancedSettingsForm />
                    </TabPanel>
                    <TabPanel value={advancedSettingsActiveTabIndex} index={1}>
                        <DisplaySettingsForm />
                    </TabPanel>
                    {showHybridSearchTab
                        && <TabPanel value={advancedSettingsActiveTabIndex} index={2}>
                            <HybridSearchForm />
                        </TabPanel>
                    }
                </SubSectiontabs>
            </AdvancedSettingsSkeleton>
        </PageContentLayout>
    );
};

export default PageContent;
