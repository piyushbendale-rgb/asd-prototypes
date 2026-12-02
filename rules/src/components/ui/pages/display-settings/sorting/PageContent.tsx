import React, { useEffect } from 'react';
import { emitEvent } from '@/hooks/useEventBus';
import Icons from '@/components/ui/common/elements/Icons';
import useUrlQueryUpdate from '@/hooks/useUrlQueryUpdate';
import Box from '@/components/ui/common/elements/layout/Box';
import { setCurrentFieldSorts } from '@/store/field-sorts/slice';
import Button from '@/components/ui/common/elements/input/Button/Index';
import { setCurrentSearchSettings } from '@/store/search-settings/slice';
import PageContentLayout from '@/components/ui/common/page-content-layout/Index';
import SortingForm from '@/components/ui/pages/display-settings/sorting/SortingForm';
import SortingList from '@/components/ui/pages/display-settings/sorting/SortingList';
import { getAllSortingDetailsAction, setFormAction } from '@/store/field-sorts/action';
import PageSkeleton, { skeletonType } from '@/components/ui/common/loader/page-skeleton/Index';
import { RootState, useAppSelector, useAppDispatch, useTranslation, useSelectedWebsite } from '@/store';
import { Dialog, PageButtonContainer } from '@/components/ui/pages/display-settings/sorting/styles/PageContent.style';

const PageContent = () => {
    const { isLoading, formState } = useAppSelector((state: RootState) => state.fieldSortsState);
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const selectedWebsite = useSelectedWebsite();

    useUrlQueryUpdate();

    useEffect(() => {
        if (selectedWebsite.siteId) appDispatch(getAllSortingDetailsAction());
    }, [appDispatch, selectedWebsite]);

    const openCreateForm = () => appDispatch(setFormAction({ type: 'OPEN_CREATE_FORM' }));
    const closeForm = () => {
        appDispatch(setFormAction({ type: formState.edited ? 'OPEN_DISCARD_DIALOG' : 'CLOSE_FORM' }));
        appDispatch(setCurrentFieldSorts(null));
        appDispatch(setCurrentSearchSettings(null));
    };

    return (
        <PageContentLayout>
            <PageSkeleton loading={isLoading} type={skeletonType.TABLE_SKELETON}>
                <>
                    <PageButtonContainer>
                        <Button
                            startIcon={<Icons.Add />}
                            variant="contained"
                            onClick={openCreateForm}
                            data-automationtestid='addbutton'
                        >
                            {translations.sorting!.addSortOptionButtonLabel}
                        </Button>
                    </PageButtonContainer>

                    <Box sx={{ width: '100%' }}>
                        <SortingList />
                    </Box>
                    <Dialog
                        open={formState.openDialog}
                        title={
                            formState.formType === 'create' ?
                                translations.sorting!.createFormCreateTitle
                                : translations.sorting!.createFormEditTitle}
                        onClose={closeForm}
                        TransitionProps={{
                            onExited: () => {
                                if (!formState.edited) {
                                    emitEvent('URL_QUERY_REMOVE', ['editid']);
                                }
                            }
                        }}
                    >
                        <SortingForm />
                    </Dialog>
                </>
            </PageSkeleton>
        </PageContentLayout>
    );
};

export default PageContent;
