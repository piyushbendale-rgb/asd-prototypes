import React, { useEffect } from 'react';
import { emitEvent } from '@/hooks/useEventBus';
import Icons from '@/components/ui/common/elements/Icons';
import useUrlQueryUpdate from '@/hooks/useUrlQueryUpdate';
import Box from '@/components/ui/common/elements/layout/Box';
import { MAX_EXACT_MATCH_LIMIT } from '@/store/exact-match/slice';
import Button from '@/components/ui/common/elements/input/Button/Index';
import MaxLimitBanner from '@/components/ui/common/max-limit-banner/Index';
import PageContentLayout from '@/components/ui/common/page-content-layout/Index';
import { getExactMatchesAction, setFormAction } from '@/store/exact-match/action';
import EmptyList from '@/components/ui/pages/search-optimizations/exact-match/EmptyList';
import PageSkeleton, { skeletonType } from '@/components/ui/common/loader/page-skeleton/Index';
import ExactMatchList from '@/components/ui/pages/search-optimizations/exact-match/ExactMatchList';
import ExactMatchForm from '@/components/ui/pages/search-optimizations/exact-match/ExactMatchForm';
import { RootState, useAppDispatch, useAppSelector, useTranslation, useSelectedWebsite } from '@/store';
import { Dialog, PageButtonContainer } from '@/components/ui/pages/search-optimizations/exact-match/styles/PageContent.style';

const PageContent = () => {
    const { formState, isLoading, exactMatches } = useAppSelector((state: RootState) => state.exactMatchesState);
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const selectedWebsite = useSelectedWebsite();

    useUrlQueryUpdate();

    useEffect(() => {
        if (selectedWebsite.siteId) appDispatch(getExactMatchesAction());
    }, [appDispatch, selectedWebsite]);

    const openCreateForm = () => appDispatch(setFormAction({ type: 'OPEN_CREATE_FORM' }));
    const closeForm = () => {
        appDispatch(setFormAction({ type: formState.edited ? 'OPEN_DISCARD_DIALOG' : 'CLOSE_FORM' }));
    };

    return (
        <PageContentLayout>
            <PageSkeleton loading={isLoading} type={skeletonType.TABLE_WITH_SEARCH_SKELETON}>
                <Box sx={{ marginInline: '24px', mb: '20px', width: '100%' }}>
                    <MaxLimitBanner
                        message={translations.exactMatch!.maxExactMatchLimitReached}
                        maxLimit={MAX_EXACT_MATCH_LIMIT}
                        currentRecordsCount={exactMatches.length}
                    />
                </Box>

                <>
                    <PageButtonContainer>
                        <Button
                            disabled={exactMatches.length >= MAX_EXACT_MATCH_LIMIT}
                            startIcon={<Icons.Add />}
                            variant="contained"
                            onClick={openCreateForm}
                            data-automationtestid='addbutton'
                        >
                            {translations.exactMatch!.addExactMatchButtonLabel}
                        </Button>
                    </PageButtonContainer>
                    <Box sx={{ width: '100%' }}>
                        {exactMatches.length > 0 ? (
                            <ExactMatchList />
                        ) : (
                            <EmptyList />
                        )}
                    </Box>
                    <Dialog
                        open={formState.openDialog}
                        title={
                            formState.formType === 'create'
                                ? translations.exactMatch!.createFormCreateTitle
                                : translations.exactMatch!.createFormEditTitle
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
                        <ExactMatchForm />
                    </Dialog>
                </>
            </PageSkeleton>
        </PageContentLayout>
    );
};

export default PageContent;
