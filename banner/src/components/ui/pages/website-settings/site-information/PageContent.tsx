import React, { useEffect } from 'react';
import useUrlQueryUpdate from '@/hooks/useUrlQueryUpdate';
import Box from '@/components/ui/common/elements/layout/Box';
import Tab from '@/components/ui/common/elements/navigation/Tabs/Tab';
import Tabs from '@/components/ui/common/elements/navigation/Tabs/Index';
import { getExtractorSizesAction } from '@/store/extractor-sizes/action';
import { getTransformerSizesAction } from '@/store/transformer-sizes/action';
import TabPanel from '@/components/ui/common/elements/navigation/Tabs/TabPanel';
import PageContentLayout from '@/components/ui/common/page-content-layout/Index';
import DevNotes from '@/components/ui/pages/website-settings/site-information/DevNotes';
import { getClusterDesignationsAction, getClustersAction } from '@/store/clusters/action';
import WebsiteInfo from '@/components/ui/pages/website-settings/site-information/WebsiteInfo';
import PageSkeleton, { skeletonType } from '@/components/ui/common/loader/page-skeleton/Index';
import { getDevNoteAction, setFormAction as setDevNotesFormAction } from '@/store/dev-notes/action';
import Implementation from '@/components/ui/pages/website-settings/site-information/Implementation';
import { setFormAction as setImplementationFormAction } from '@/store/search-configurations/action';
import { RootState, useAppDispatch, useAppSelector, useSelectedWebsite, useTranslation } from '@/store';
import ClusterManagement from '@/components/ui/pages/website-settings/site-information/ClusterManagement';
import { PageContainer } from '@/components/ui/pages/website-settings/site-information/styles/PageContent.style';
import { buildCatelogWebsitesListAction, getCurrenciesAction, getPriorityTypesAction, setSiteInfoActiveTabIndexAction, setFormAction as setWebsiteInfoFormAction } from '@/store/websites/action';

const PageContent = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const selectedWebsite = useSelectedWebsite();
    const devNotesState = useAppSelector((state: RootState) => state.devNotesState);
    const implementationState = useAppSelector((state: RootState) => state.searchConfigurationsState);
    const websiteInfoState = useAppSelector((state: RootState) => state.websitesState);
    const clustersState = useAppSelector((state: RootState) => state.clustersState);
    const extractorSizesState = useAppSelector((state: RootState) => state.extractorSizesState);
    const transformerSizesState = useAppSelector((state: RootState) => state.transformerSizesState);

    useUrlQueryUpdate();

    const askPermission = () => {
        return new Promise<boolean>((resolve) => {
            if (websiteInfoState.siteInfoActiveTabIndex === 0)
                appDispatch(setWebsiteInfoFormAction({ type: 'TAB_NAVIGATE_OPEN_DISCARD_DIALOG', discardDialogConfirmationResolver: resolve }));
            else if (websiteInfoState.siteInfoActiveTabIndex === 1)
                appDispatch(setImplementationFormAction({ type: 'TAB_NAVIGATE_OPEN_DISCARD_DIALOG', discardDialogConfirmationResolver: resolve }));
            else if (websiteInfoState.siteInfoActiveTabIndex === 2)
                appDispatch(setDevNotesFormAction({ type: 'TAB_NAVIGATE_OPEN_DISCARD_DIALOG', discardDialogConfirmationResolver: resolve }));
        });
    };

    const handleChange = async (_event: React.SyntheticEvent, newValue: number) => {
        if (devNotesState.formState.edited || implementationState.formState.edited || websiteInfoState.formState.edited) {
            const canSwitch = await askPermission();
            if (!canSwitch) return;
        }
        appDispatch(setSiteInfoActiveTabIndexAction(newValue));
        appDispatch(setWebsiteInfoFormAction({ type: 'FORM_RESETED' }));
        appDispatch(setImplementationFormAction({ type: 'FORM_RESETED' }));
        appDispatch(setDevNotesFormAction({ type: 'FORM_RESETED' }));
    };

    useEffect(() => {
        if (selectedWebsite.siteId) {
            appDispatch(getDevNoteAction());
            appDispatch(getClustersAction());
            appDispatch(getClusterDesignationsAction());
            appDispatch(buildCatelogWebsitesListAction());
            appDispatch(getExtractorSizesAction());
            appDispatch(getPriorityTypesAction());
            appDispatch(getTransformerSizesAction());
            appDispatch(getCurrenciesAction());
        }
        appDispatch(setSiteInfoActiveTabIndexAction());
    }, [appDispatch, selectedWebsite]);

    return (
        <PageContentLayout>
            <PageSkeleton
                loading={
                    devNotesState.isLoading
                    || clustersState.isClustersLoading
                    || clustersState.isClusterDesignationsLoading
                    || extractorSizesState.isExtractorSizesLoading
                    || websiteInfoState.isPriorityTypesLoading
                    || websiteInfoState.isCurrenciesLoading
                    || transformerSizesState.isTransformerSizesLoading
                }
                type={skeletonType.TAB_FORM_VIEW_SKELETON}
            >
                <PageContainer>
                    <Box>
                        <Tabs value={websiteInfoState.siteInfoActiveTabIndex} onChange={handleChange} aria-label='site information tabs'>
                            <Tab data-automationtestid='tab-menu-1' label={translations.siteInformation!.websiteInformation} />
                            <Tab data-automationtestid='tab-menu-2' label={translations.siteInformation!.implementation} />
                            <Tab data-automationtestid='tab-menu-3' label={translations.siteInformation!.devNotes} />
                            <Tab data-automationtestid='tab-menu-4' label={translations.siteInformation!.engineeringZone} />
                        </Tabs>
                    </Box>
                    <TabPanel value={websiteInfoState.siteInfoActiveTabIndex} index={0}>
                        <WebsiteInfo />
                    </TabPanel>
                    <TabPanel value={websiteInfoState.siteInfoActiveTabIndex} index={1}>
                        <Implementation />
                    </TabPanel>
                    <TabPanel value={websiteInfoState.siteInfoActiveTabIndex} index={2}>
                        <DevNotes />
                    </TabPanel>
                    <TabPanel value={websiteInfoState.siteInfoActiveTabIndex} index={3}>
                        <ClusterManagement />
                    </TabPanel>
                </PageContainer>
            </PageSkeleton>
        </PageContentLayout>
    );
};

export default PageContent;
