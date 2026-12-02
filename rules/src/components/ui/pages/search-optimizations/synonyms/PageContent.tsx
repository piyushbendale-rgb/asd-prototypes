import React, { useEffect } from 'react';
import { emitEvent } from '@/hooks/useEventBus';
import { SynonymsType } from '@/enums/synonyms-type';
import useUrlQueryUpdate from '@/hooks/useUrlQueryUpdate';
import { MAX_SYNONYMS_LIMIT } from '@/store/synonyms/slice';
import useUrlParamHandler from '@/hooks/useUrlParamHandler';
import Box from '@/components/ui/common/elements/layout/Box';
import Tab from '@/components/ui/common/elements/navigation/Tabs/Tab';
import Tabs from '@/components/ui/common/elements/navigation/Tabs/Index';
import MaxLimitBanner from '@/components/ui/common/max-limit-banner/Index';
import TabPanel from '@/components/ui/common/elements/navigation/Tabs/TabPanel';
import PageContentLayout from '@/components/ui/common/page-content-layout/Index';
import SynonymsForm from '@/components/ui/pages/search-optimizations/synonyms/SynonymsForm';
import PageSkeleton, { skeletonType } from '@/components/ui/common/loader/page-skeleton/Index';
import SynonymsContent from '@/components/ui/pages/search-optimizations/synonyms/SynonymsContent';
import { useAppDispatch, useAppSelector, RootState, useTranslation, useSelectedWebsite } from '@/store';
import { Dialog, PageContainer } from '@/components/ui/pages/search-optimizations/synonyms/styles/PageContent.style';
import { setFormAction, getSynonymsAction, setSynonymsActiveTabIndexAction, setCurrentSynonymsAction, setAnalyticsLinkQueryAction } from '@/store/synonyms/action';

const PageContent = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const {
        formState,
        oneWaySynonyms,
        groupedSynonyms,
        isLoading,
        synonymsActiveTabIndex
    } = useAppSelector((state: RootState) => state.synonymsState);
    const selectedWebsite = useSelectedWebsite();
    const totalSynonymsCount = groupedSynonyms.length + oneWaySynonyms.length;

    useUrlQueryUpdate();

    useEffect(() => {
        if (selectedWebsite.siteId) {
            appDispatch(getSynonymsAction());
            appDispatch(setSynonymsActiveTabIndexAction());
        }
    }, [appDispatch, selectedWebsite]);

    useUrlParamHandler({
        param: 'query',
        deps: [...groupedSynonyms, ...oneWaySynonyms].length > 0 && !isLoading
            ? [groupedSynonyms, oneWaySynonyms]
            : [],
        onMatch: (query) => {
            appDispatch(setAnalyticsLinkQueryAction(query));
            appDispatch(setFormAction({ type: 'OPEN_CREATE_FORM' }));
        },
    });

    useUrlParamHandler({
        param: 'editid',
        deps: [...groupedSynonyms, ...oneWaySynonyms].length > 0 && !isLoading
            ? [groupedSynonyms, oneWaySynonyms]
            : [],
        onMatch: (id) => {
            const synonyms = [...groupedSynonyms, ...oneWaySynonyms];
            const current = synonyms.find((keyword) => keyword.id === Number(id));

            if (!current) return;

            appDispatch(
                setSynonymsActiveTabIndexAction(
                    current.type === SynonymsType.GROUPED ? 0 : 1
                )
            );
            appDispatch(setCurrentSynonymsAction(current));
            appDispatch(setFormAction({ type: 'OPEN_EDIT_FORM' }));
        },
    });

    const handleChange = (event: React.SyntheticEvent, newValue: number) => {
        appDispatch(setSynonymsActiveTabIndexAction(newValue));
    };

    const closeForm = () => {
        appDispatch(setFormAction({ type: formState.edited ? 'OPEN_DISCARD_DIALOG' : 'CLOSE_FORM' }));
        appDispatch(setAnalyticsLinkQueryAction(null));
    };

    return (
        <PageContentLayout>
            <PageSkeleton loading={isLoading} type={skeletonType.ADMIN_TABLE_SKELETON}>
                <Box sx={{ marginInline: '24px', mb: '20px', width: '100%' }}>
                    <MaxLimitBanner
                        message={translations.synonyms!.maxSynonymsLimitReached}
                        maxLimit={MAX_SYNONYMS_LIMIT}
                        currentRecordsCount={totalSynonymsCount}
                    />
                </Box>
                <PageContainer>
                    <Box> 
                        <Tabs value={synonymsActiveTabIndex} onChange={handleChange} aria-label="synonyms tabs">
                            <Tab data-automationtestid='tab-menu-1' label={`${translations.synonyms!.groupSynonymsTabLabel} (${groupedSynonyms.length})`} />
                            <Tab data-automationtestid='tab-menu-2' label={`${translations.synonyms!.oneWaySynonymsTabLabel} (${oneWaySynonyms.length})`} />
                        </Tabs>
                    </Box>
                    <TabPanel value={synonymsActiveTabIndex} index={0}>
                        <SynonymsContent type={SynonymsType.GROUPED} />
                    </TabPanel>
                    <TabPanel value={synonymsActiveTabIndex} index={1}>
                        <SynonymsContent type={SynonymsType.ONEWAY} />
                    </TabPanel>
                </PageContainer>
                <Dialog
                    open={formState.openDialog}
                    TransitionProps={{
                        onExited: () => {
                            if (!formState.edited) {
                                emitEvent('URL_QUERY_REMOVE', ['query', 'editid']);
                            }
                        }
                    }}
                    title={
                        formState.formType === 'edit'
                            ? translations.synonyms!.synonymsCreateFormEditTitle
                            : synonymsActiveTabIndex === 0
                                ? translations.synonyms!.groupSynonymsCreateFormTitle
                                : translations.synonyms!.oneWaySynonymsCreateFormTitle
                    }
                    onClose={closeForm}>
                    <SynonymsForm type={synonymsActiveTabIndex === 0 ? SynonymsType.GROUPED : SynonymsType.ONEWAY} />
                </Dialog>
            </PageSkeleton>
        </PageContentLayout>
    );
};

export default PageContent;
