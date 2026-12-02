import React, { useEffect } from 'react';
import useUrlQueryUpdate from '@/hooks/useUrlQueryUpdate';
import Box from '@/components/ui/common/elements/layout/Box';
import { getMultipleFieldStatsAction } from '@/store/fields/action';
import { setFormAction } from '@/store/search-configurations/action';
import Tab from '@/components/ui/common/elements/navigation/Tabs/Tab';
import SearchConfigurationName from '@/enums/search-configuration-name';
import Tabs from '@/components/ui/common/elements/navigation/Tabs/Index';
import TabPanel from '@/components/ui/common/elements/navigation/Tabs/TabPanel';
import PageContentLayout from '@/components/ui/common/page-content-layout/Index';
import PageSkeleton, { skeletonType } from '@/components/ui/common/loader/page-skeleton/Index';
import HardSorts from '@/components/ui/pages/search-optimizations/background-configurations/hard-sorts/Index';
import { PageContainer } from '@/components/ui/pages/search-optimizations/background-configurations/styles/PageContent.style';
import BackgroundFilters from '@/components/ui/pages/search-optimizations/background-configurations/background-filters/Index';
import { getBackgroundFiltersAction, setBackgroundConfigurationsActiveTabIndexAction } from '@/store/background-filter/action';
import { RootState, useAppDispatch, useSelectedWebsite, useTranslation, useAppSelector, useSearchConfigurations } from '@/store';

const PageContent = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const selectedWebsite = useSelectedWebsite();
    const { searchConfigurations, formState, isLoading } = useSearchConfigurations();
    const backgroundFiltersState = useAppSelector((state: RootState) => state.backgroundFiltersState);

    useUrlQueryUpdate();

    const askPermission = () => {
        return new Promise<boolean>((resolve) => {
            if (backgroundFiltersState.backgroundConfigurationsActiveTabIndex === 1)
                appDispatch(setFormAction({ type: 'TAB_NAVIGATE_OPEN_DISCARD_DIALOG', discardDialogConfirmationResolver: resolve }));
        });
    };

    const handleChange = async (_event: React.SyntheticEvent, newValue: number) => {
        if (formState.edited) {
            const canSwitch = await askPermission();
            if (!canSwitch) return;
        }
        appDispatch(setBackgroundConfigurationsActiveTabIndexAction(newValue));
        appDispatch(setFormAction({ type: 'FORM_RESETED' }));
    };

    useEffect(() => {
        if (selectedWebsite.siteId) {
            const hardSort = searchConfigurations?.[SearchConfigurationName.HARD_SORTS]?.value;
            if (hardSort) {
                const fieldNames = JSON.parse(hardSort || '[]')
                    ?.map?.((item: { field?: string }) => item.field)
                    .filter(Boolean) ?? [];

                if (fieldNames.length) {
                    appDispatch(getMultipleFieldStatsAction(fieldNames));
                }
            }
            appDispatch(getBackgroundFiltersAction());
        };
        appDispatch(setBackgroundConfigurationsActiveTabIndexAction());
    }, [appDispatch, selectedWebsite, searchConfigurations]);

    return (
        <PageContentLayout>
            <PageSkeleton
                loading={
                    backgroundFiltersState.isLoading
                    || isLoading
                }
                type={skeletonType.TABLE_WITH_SEARCH_SKELETON}>
                <>
                    <PageContainer>
                        <Box>
                            <Tabs value={backgroundFiltersState.backgroundConfigurationsActiveTabIndex} onChange={handleChange} aria-label='Background Configuration tabs'>
                                <Tab data-automationtestid='tab-menu-1' label={translations.backgroundConfigurations!.filterTabPanelHeaderLabel} />
                                <Tab data-automationtestid='tab-menu-2' label={translations.hardSorts!.hardSortsTabPanelHeaderLabel} />
                            </Tabs>
                        </Box>
                        <TabPanel value={backgroundFiltersState.backgroundConfigurationsActiveTabIndex} index={0}>
                            <BackgroundFilters />
                        </TabPanel>
                        <TabPanel value={backgroundFiltersState.backgroundConfigurationsActiveTabIndex} index={1}>
                            <HardSorts />
                        </TabPanel>
                    </PageContainer>
                </>
            </PageSkeleton>
        </PageContentLayout >
    );
};

export default PageContent;
