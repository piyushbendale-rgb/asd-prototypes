import { useEffect } from 'react';
import { UserRole } from '@/enums/user-roles';
import { Redirects } from '@/models/Redirects';
import { emitEvent } from '@/hooks/useEventBus';
import Icons from '@/components/ui/common/elements/Icons';
import useUrlQueryUpdate from '@/hooks/useUrlQueryUpdate';
import useUrlParamHandler from '@/hooks/useUrlParamHandler';
import Box from '@/components/ui/common/elements/layout/Box';
import { MAX_REDIRECTS_LIMIT } from '@/store/redirects/slice';
import Button from '@/components/ui/common/elements/input/Button/Index';
import MaxLimitBanner from '@/components/ui/common/max-limit-banner/Index';
import PageContentLayout from '@/components/ui/common/page-content-layout/Index';
import EmptyList from '@/components/ui/pages/search-optimizations/redirects/EmptyList';
import SecuredRoleBasedAccess from '@/components/ui/HOC/secured-role-based-access/Index';
import UploadAction from '@/components/ui/pages/search-optimizations/redirects/UploadAction';
import RedirectsForm from '@/components/ui/pages/search-optimizations/redirects/RedirectsForm';
import RedirectsList from '@/components/ui/pages/search-optimizations/redirects/RedirectsList';
import PageSkeleton, { skeletonType } from '@/components/ui/common/loader/page-skeleton/Index';
import DownloadAction from '@/components/ui/pages/search-optimizations/redirects/DownloadAction';
import { RootState, useAppDispatch, useAppSelector, useTranslation, useSelectedWebsite } from '@/store';
import ExistingRedirectsDialog from '@/components/ui/pages/search-optimizations/redirects/ExistingRedirectsDialog';
import { Dialog, PageButtonContainer } from '@/components/ui/pages/search-optimizations/redirects/styles/PageContent.style';
import { getRedirectsAction, setAnalyticsLinkQueryAction, setCurrentRedirectsAction, setFormAction } from '@/store/redirects/action';

const PageContent = () => {
    const appDispatch = useAppDispatch();
    const { isLoading, redirects, formState } = useAppSelector((state: RootState) => state.redirectsState);
    const { translations } = useTranslation();
    const selectedWebsite = useSelectedWebsite();
    const uniqueTermsCount = new Set(redirects.flatMap((redirect: Redirects) => redirect.terms)).size;

    useUrlQueryUpdate();

    useEffect(() => {
        if (selectedWebsite.siteId) appDispatch(getRedirectsAction());
    }, [appDispatch, selectedWebsite]);

    useUrlParamHandler({
        param: 'query',
        deps: [redirects].length > 0 && !isLoading ? [redirects] : [],
        onMatch: (query) => {
            appDispatch(setAnalyticsLinkQueryAction(query));
            appDispatch(setFormAction({ type: 'OPEN_CREATE_FORM' }));
        },
    });

    useUrlParamHandler({
        param: 'editid',
        deps: [redirects].length > 0 && !isLoading ? [redirects] : [],
        onMatch: (id) => {
            const currentRedirects = redirects.find((keyword: Redirects) => keyword.id === id);
            if (currentRedirects) {
                appDispatch(setCurrentRedirectsAction(currentRedirects));
                appDispatch(setFormAction({ type: 'OPEN_EDIT_FORM' }));
            }
        },
    });

    const openCreateForm = () => appDispatch(setFormAction({ type: 'OPEN_CREATE_FORM' }));
    const closeForm = () => {
        appDispatch(setFormAction({ type: formState.edited ? 'OPEN_DISCARD_DIALOG' : 'CLOSE_FORM' }));
        appDispatch(setAnalyticsLinkQueryAction(null));
    };

    return (
        <PageContentLayout>
            <PageSkeleton loading={isLoading} type={skeletonType.ADMIN_TABLE_SKELETON}>
                <>
                    <Box sx={{ marginInline: '24px', mb: '20px', width: '100%' }}>
                        <MaxLimitBanner
                            message={translations.redirects!.maxRedirectsLimitReached}
                            maxLimit={MAX_REDIRECTS_LIMIT}
                            currentRecordsCount={uniqueTermsCount}
                        />
                    </Box>
                    <PageButtonContainer>
                        <Button
                            disabled={uniqueTermsCount >= MAX_REDIRECTS_LIMIT}
                            startIcon={<Icons.Add />}
                            variant="contained"
                            onClick={openCreateForm}
                            data-automationtestid='addbutton'
                        >
                            {translations.redirects!.addFilterButtonLabel}
                        </Button>
                        <SecuredRoleBasedAccess orgRoles={[UserRole.ROLE_SUPERUSER, UserRole.ROLE_DEVELOPER]}>
                            <UploadAction />
                        </SecuredRoleBasedAccess>
                        <DownloadAction />
                    </PageButtonContainer>
                    {redirects.length > 0 ? (
                        <RedirectsList />
                    ) : (
                        <EmptyList />
                    )}
                    <Dialog
                        open={formState.openDialog}
                        title={
                            formState.formType === 'create'
                                ? translations.redirects!.createFormTitle
                                : translations.redirects!.createFormEditTitle
                        }
                        onClose={closeForm}
                        TransitionProps={{
                            onExited: () => {
                                if (!formState.edited) {
                                    emitEvent('URL_QUERY_REMOVE', ['query', 'editid']);
                                }
                            }
                        }}>
                        <RedirectsForm />
                    </Dialog>
                    <ExistingRedirectsDialog />
                </>
            </PageSkeleton>
        </PageContentLayout>
    );
};

export default PageContent;
