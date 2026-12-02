import React, { useEffect } from 'react';
import { emitEvent } from '@/hooks/useEventBus';
import FilteringType from '@/enums/filetring-type';
import useUrlQueryUpdate from '@/hooks/useUrlQueryUpdate';
import Box from '@/components/ui/common/elements/layout/Box';
import Tab from '@/components/ui/common/elements/navigation/Tabs/Tab';
import Tabs from '@/components/ui/common/elements/navigation/Tabs/Index';
import TabPanel from '@/components/ui/common/elements/navigation/Tabs/TabPanel';
import PageContentLayout from '@/components/ui/common/page-content-layout/Index';
import { useAppDispatch, useFields, useSelectedWebsite, useTranslation } from '@/store';
import FilteringForm from '@/components/ui/pages/display-settings/filtering/FilteringForm';
import FilteringContent from '@/components/ui/pages/display-settings/filtering/FilteringContent';
import FilteringSkeleton from '@/components/ui/pages/display-settings/filtering/FilteringSkeleton';
import DefaultMaxValueSelect from '@/components/ui/pages/display-settings/filtering/DefaultMaxValueSelect';
import { Dialog, Wrapper } from '@/components/ui/pages/display-settings/filtering/styles/PageContent.style';
import { getFilteringAction, setFilteringActiveTabIndexAction, setFormAction } from '@/store/fields/filtering-action';

const PageContent = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const selectedWebsite = useSelectedWebsite();
    const { filteringActiveTabIndex, isLoading, pinnedFilters, smartSortedFilters, formState } = useFields();

    useUrlQueryUpdate();

    useEffect(() => {
        if (selectedWebsite.siteId && !isLoading) appDispatch(getFilteringAction(false));
        appDispatch(setFilteringActiveTabIndexAction());
    }, [appDispatch, selectedWebsite, isLoading]);

    const handleChange = (event: React.SyntheticEvent, newSelectedTabIndex: number) => appDispatch(setFilteringActiveTabIndexAction(newSelectedTabIndex));
    const closeForm = () => {
        appDispatch(setFormAction({ type: formState.edited ? 'OPEN_DISCARD_DIALOG' : 'CLOSE_FORM' }));
    };

    return (
        <PageContentLayout>
            <FilteringSkeleton loading={isLoading}>
                <Box sx={{ width: '100%' }}>
                    <Wrapper>
                        <Box>
                            <Tabs value={filteringActiveTabIndex} onChange={handleChange} aria-label="filtering tabs">
                                <Tab data-automationtestid='tab-menu-1'
                                    label={`${translations.filtering!.pinnedTabLabel} (${pinnedFilters.length})`} />
                                <Tab data-automationtestid='tab-menu-2'
                                    label={`${translations.filtering!.smartSortedTabLabel} (${smartSortedFilters.length})`} />
                            </Tabs>
                        </Box>
                        <DefaultMaxValueSelect />
                    </Wrapper>
                    <TabPanel value={filteringActiveTabIndex} index={0}>
                        <FilteringContent type={FilteringType.PINNED} />
                    </TabPanel>
                    <TabPanel value={filteringActiveTabIndex} index={1}>
                        <FilteringContent type={FilteringType.SMART_SORT} />
                    </TabPanel>
                </Box>
                <Dialog
                    open={formState.openDialog}
                    title={
                        formState.formType === 'create'
                            ? translations.filtering!.createFormCreateTitle
                            : translations.filtering!.createFormEditTitle
                    }
                    onClose={closeForm}
                    TransitionProps={{
                        onExited: () => {
                            if (!formState.edited) {
                                emitEvent('URL_QUERY_REMOVE', ['editid']);
                            }
                        }
                    }}>
                    <FilteringForm type={filteringActiveTabIndex === 0 ? FilteringType.PINNED : FilteringType.SMART_SORT} />
                </Dialog>
            </FilteringSkeleton>
        </PageContentLayout>
    );
};

export default PageContent;
