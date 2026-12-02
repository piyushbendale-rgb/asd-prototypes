import React, { useEffect } from 'react';
import { emitEvent } from '@/hooks/useEventBus';
import Icons from '@/components/ui/common/elements/Icons';
import useUrlQueryUpdate from '@/hooks/useUrlQueryUpdate';
import Box from '@/components/ui/common/elements/layout/Box';
import Button from '@/components/ui/common/elements/input/Button/Index';
import MaxLimitBanner from '@/components/ui/common/max-limit-banner/Index';
import { MAX_QUERY_REPLACEMENTS_LIMIT } from '@/store/query-replacement/slice';
import PageContentLayout from '@/components/ui/common/page-content-layout/Index';
import { getQueryReplacementsAction, setFormAction } from '@/store/query-replacement/action';
import EmptyList from '@/components/ui/pages/search-optimizations/query-replacement/EmptyList';
import PageSkeleton, { skeletonType } from '@/components/ui/common/loader/page-skeleton/Index';
import { RootState, useAppDispatch, useAppSelector, useTranslation, useSelectedWebsite } from '@/store';
import QueryReplacementList from '@/components/ui/pages/search-optimizations/query-replacement/QueryReplacementList';
import QueryReplacementForm from '@/components/ui/pages/search-optimizations/query-replacement/QueryReplacementForm';
import { Dialog, PageButtonContainer } from '@/components/ui/pages/search-optimizations/query-replacement/styles/PageContent.style';

const PageContent = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const { formState, isLoading, queryReplacements } = useAppSelector((state: RootState) => state.queryReplacementsState);
    const selectedWebsite = useSelectedWebsite();

    useUrlQueryUpdate();

    useEffect(() => {
        if (selectedWebsite.siteId) appDispatch(getQueryReplacementsAction());
    }, [appDispatch, selectedWebsite]);

    const openCreateForm = () => appDispatch(setFormAction({ type: 'OPEN_CREATE_FORM' }));
    const closeForm = () => {
        appDispatch(setFormAction({ type: formState.edited ? 'OPEN_DISCARD_DIALOG' : 'CLOSE_FORM' }));
    };

    return (
        <PageContentLayout>
            <PageSkeleton loading={isLoading} type={skeletonType.TABLE_WITH_SEARCH_SKELETON}>
                <>
                    <Box sx={{ marginInline: '24px', mb: '20px', width: '100%' }}>
                        <MaxLimitBanner
                            message={translations.queryReplacements!.maxQueryReplacementLimitReached}
                            maxLimit={MAX_QUERY_REPLACEMENTS_LIMIT}
                            currentRecordsCount={queryReplacements.length}
                        />
                    </Box>
                    <PageButtonContainer>
                        <Button
                            disabled={queryReplacements.length >= MAX_QUERY_REPLACEMENTS_LIMIT}
                            startIcon={<Icons.Add />}
                            variant="contained"
                            onClick={openCreateForm}
                            data-automationtestid='addbutton'
                        >
                            {translations.queryReplacements!.addFilterButtonLabel}
                        </Button>
                    </PageButtonContainer>
                    <Box sx={{ width: '100%' }}>
                        {queryReplacements.length > 0 ? (
                            <QueryReplacementList />
                        ) : (
                            <EmptyList />
                        )}
                    </Box>
                    <Dialog
                        open={formState.openDialog}
                        title={
                            formState.formType === 'create'
                                ? translations.queryReplacements!.createFormCreateTitle
                                : translations.queryReplacements!.createFormEditTitle
                        }
                        onClose={closeForm}
                        TransitionProps={{
                            onExited: () => {
                                if (!formState.edited) {
                                    emitEvent('URL_QUERY_REMOVE', ['editid']);
                                }
                            }
                        }}
                    >
                        <QueryReplacementForm />
                    </Dialog>
                </>
            </PageSkeleton>
        </PageContentLayout>
    );
};

export default PageContent;
