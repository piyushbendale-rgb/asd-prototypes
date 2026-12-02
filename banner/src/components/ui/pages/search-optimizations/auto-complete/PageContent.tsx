import React, { useEffect } from 'react';
import { Typography } from '@mui/material';
import useUrlQueryUpdate from '@/hooks/useUrlQueryUpdate';
import Box from '@/components/ui/common/elements/layout/Box';
import Tab from '@/components/ui/common/elements/navigation/Tabs/Tab';
import Tabs from '@/components/ui/common/elements/navigation/Tabs/Index';
import TabPanel from '@/components/ui/common/elements/navigation/Tabs/TabPanel';
import PageContentLayout from '@/components/ui/common/page-content-layout/Index';
import { getAutoCompleteBlockListAction } from '@/store/auto-complete-blocklist/action';
import PageSkeleton, { skeletonType } from '@/components/ui/common/loader/page-skeleton/Index';
import { useAppDispatch, useAppSelector, RootState, useSelectedWebsite, useTranslation } from '@/store';
import PopularSearchTimeFrame from '@/components/ui/pages/search-optimizations/auto-complete/PopularSearchTimeFrame';
import AutoCompleteCurations from '@/components/ui/pages/search-optimizations/auto-complete/auto-complete-curations/Index';
import AutoCompleteBlockList from '@/components/ui/pages/search-optimizations/auto-complete/auto-complete-blocklist/Index';
import { getAutoCompleteCurationsAction, setAutoCompleteActiveTabIndexAction } from '@/store/auto-complete-curations/action';
import { PageContainer, SubSection, TabContentBox, SubSectiontabs } from '@/components/ui/pages/search-optimizations/auto-complete/styles/PageContent.style';

const PageContent = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const selectedWebsite = useSelectedWebsite();
    const { autoCompleteBlockList } = useAppSelector((state: RootState) => state.autoCompleteBlockListState);
    const { isLoading: isPopularSearchTimeFrameLoading } = useAppSelector((state: RootState) => state.searchConfigurationsState);
    const { autoCompleteActiveTabIndex, autoCompleteCurations, isLoading } = useAppSelector((state: RootState) => state.autoCompleteCurationsState);

    useUrlQueryUpdate();

    useEffect(() => {
        if (selectedWebsite.siteId) {
            appDispatch(getAutoCompleteCurationsAction());
            appDispatch(getAutoCompleteBlockListAction());
            appDispatch(setAutoCompleteActiveTabIndexAction());
        }
    }, [appDispatch, selectedWebsite]);
    
    const handleChange = (_event: React.SyntheticEvent, newValue: number) => {
        appDispatch(setAutoCompleteActiveTabIndexAction(newValue));
    };

    return (
        <PageContentLayout>
            <PageSkeleton loading={isLoading || isPopularSearchTimeFrameLoading} type={skeletonType.ADMIN_TABLE_SKELETON}>
                <PageContainer>
                    <SubSection>
                        <TabContentBox>
                            <Box>
                                <Typography>
                                    {translations.autoComplete!.popularSearchTimeframeTextFieldHeader}
                                </Typography>
                                <Typography>
                                    {translations.autoComplete!.popularSearchTimeframeTextFieldSubHeader}
                                </Typography>
                            </Box>
                        </TabContentBox>
                        <PopularSearchTimeFrame />
                    </SubSection>
                    <SubSectiontabs>
                        <Tabs value={autoCompleteActiveTabIndex} onChange={handleChange}>
                            <Tab label={`${translations.autoComplete!.customPopularSearchTabLabel} (${autoCompleteCurations.length})`} />
                            <Tab label={`${translations.autoComplete!.excludeTermsTabLabel} (${autoCompleteBlockList.length})`} />
                        </Tabs>
                        <TabPanel value={autoCompleteActiveTabIndex} index={0}>
                            <AutoCompleteCurations />
                        </TabPanel>
                        <TabPanel value={autoCompleteActiveTabIndex} index={1}>
                            <AutoCompleteBlockList />
                        </TabPanel>
                    </SubSectiontabs>
                </PageContainer>
            </PageSkeleton>
        </PageContentLayout>
    );
};

export default PageContent;
