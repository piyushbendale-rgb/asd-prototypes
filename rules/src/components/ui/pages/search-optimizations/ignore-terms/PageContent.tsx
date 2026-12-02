import React, { useEffect } from 'react';
import { emitEvent } from '@/hooks/useEventBus';
import Icons from '@/components/ui/common/elements/Icons';
import useUrlQueryUpdate from '@/hooks/useUrlQueryUpdate';
import Box from '@/components/ui/common/elements/layout/Box';
import { MAX_IGNORE_TERMS_LIMIT } from '@/store/ignore-terms/slice';
import Button from '@/components/ui/common/elements/input/Button/Index';
import MaxLimitBanner from '@/components/ui/common/max-limit-banner/Index';
import PageContentLayout from '@/components/ui/common/page-content-layout/Index';
import { getIgnoreTermsAction, setFormAction } from '@/store/ignore-terms/action';
import EmptyList from '@/components/ui/pages/search-optimizations/ignore-terms/EmptyList';
import PageSkeleton, { skeletonType } from '@/components/ui/common/loader/page-skeleton/Index';
import IgnoreTermsList from '@/components/ui/pages/search-optimizations/ignore-terms/IgnoreTermsList';
import IgnoreTermsForm from '@/components/ui/pages/search-optimizations/ignore-terms/IgnoreTermsForm';
import { RootState, useAppDispatch, useAppSelector, useTranslation, useSelectedWebsite } from '@/store';
import { Dialog, PageButtonContainer } from '@/components/ui/pages/search-optimizations/ignore-terms/styles/PageContent.style';

const PageContent = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const { formState, isLoading, ignoreTerms } = useAppSelector((state: RootState) => state.ignoreTermsState);
    const selectedWebsite = useSelectedWebsite();

    useUrlQueryUpdate();

    useEffect(() => {
        if (selectedWebsite.siteId) appDispatch(getIgnoreTermsAction());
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
                        message={translations.ignoreTerms!.maxIgnoreTermsLimitReached}
                        maxLimit={MAX_IGNORE_TERMS_LIMIT}
                        currentRecordsCount={ignoreTerms.length}
                    />
                </Box>
                <>
                    <PageButtonContainer>
                        <Button
                            disabled={ignoreTerms.length >= MAX_IGNORE_TERMS_LIMIT}
                            startIcon={<Icons.Add />}
                            variant="contained"
                            onClick={openCreateForm}
                            data-automationtestid='addbutton'
                        >
                            {translations.ignoreTerms!.addIgnoreTermsButtonLabel}
                        </Button>
                    </PageButtonContainer>
                    <Box sx={{ width: '100%' }}>
                        {ignoreTerms.length > 0 ? (
                            <IgnoreTermsList />
                        ) : (
                            <EmptyList />
                        )}
                    </Box>
                    <Dialog
                        open={formState.openDialog}
                        title={
                            formState.formType === 'create'
                                ? translations.ignoreTerms!.createFormCreateTitle
                                : translations.ignoreTerms!.createFormEditTitle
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
                        <IgnoreTermsForm />
                    </Dialog>
                </>
            </PageSkeleton>
        </PageContentLayout >
    );
};

export default PageContent;
