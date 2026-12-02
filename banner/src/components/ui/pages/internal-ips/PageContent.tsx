import React, { useEffect } from 'react';
import { emitEvent } from '@/hooks/useEventBus';
import Icons from '@/components/ui/common/elements/Icons';
import useUrlQueryUpdate from '@/hooks/useUrlQueryUpdate';
import Box from '@/components/ui/common/elements/layout/Box';
import EmptyList from '@/components/ui/pages/internal-ips/EmptyList';
import Button from '@/components/ui/common/elements/input/Button/Index';
import MaxLimitBanner from '@/components/ui/common/max-limit-banner/Index';
import PageContentLayout from '@/components/ui/common/page-content-layout/Index';
import InternalIPsForm from '@/components/ui/pages/internal-ips/InternalIPsForm';
import InternalIPsList from '@/components/ui/pages/internal-ips/InternalIPsList';
import { getInternalIPsAction, setFormAction } from '@/store/internal-ips/action';
import PageSkeleton, { skeletonType } from '@/components/ui/common/loader/page-skeleton/Index';
import { RootState, useAppDispatch, useAppSelector, useSelectedWebsite, useTranslation } from '@/store';
import { Dialog, PageButtonContainer } from '@/components/ui/pages/internal-ips/styles/PageContent.style';

const MAX_IP_COUNT = 100;

const PageContent = () => {
    const { internalIPs, formState, isLoading } = useAppSelector((state: RootState) => state.internalIPsState);
    const appDispatch = useAppDispatch();
    const selectedWebsite = useSelectedWebsite();
    const { translations } = useTranslation();

    useUrlQueryUpdate();

    useEffect(() => {
        if (selectedWebsite.siteId) appDispatch(getInternalIPsAction());
    }, [appDispatch, selectedWebsite]);

    const openCreateForm = () => appDispatch(setFormAction({ type: 'OPEN_CREATE_FORM' }));
    const closeForm = () => {
        appDispatch(setFormAction({ type: formState.edited ? 'OPEN_DISCARD_DIALOG' : 'CLOSE_FORM' }));
    };

    return (
        <PageContentLayout>
            <PageSkeleton loading={isLoading} type={skeletonType.TABLE_WITH_SEARCH_SKELETON}>
                <Box sx={{ m: '10px', width: '100%' }}>
                    <MaxLimitBanner
                        message={translations.internalIPs!.internalIPLimitReached}
                        maxLimit={MAX_IP_COUNT}
                        currentRecordsCount={internalIPs.length}
                    />
                </Box>
                <>
                    <PageButtonContainer>
                        <Button
                            startIcon={<Icons.Add />}
                            variant="contained"
                            onClick={openCreateForm}
                            disabled={internalIPs.length >= MAX_IP_COUNT}
                            data-automationtestid='addbutton'
                        >
                            {translations.internalIPs!.addInternalIPButtonLabel}
                        </Button>
                    </PageButtonContainer>
                    <Box sx={{ width: '100%' }}>
                        {internalIPs.length > 0 ? (
                            <InternalIPsList />
                        ) : (
                            <EmptyList />
                        )}
                    </Box>
                    <Dialog
                        open={formState.openDialog}
                        title={
                            formState.formType === 'create'
                                ? translations.internalIPs!.createFormCreateTitle
                                : translations.internalIPs!.createFormEditTitle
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
                        <InternalIPsForm />
                    </Dialog>
                </>
            </PageSkeleton>
        </PageContentLayout>
    );
};

export default PageContent;
