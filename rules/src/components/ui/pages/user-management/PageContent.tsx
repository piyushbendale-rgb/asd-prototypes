import { useEffect } from 'react';
import { UserRole } from '@/enums/user-roles';
import { emitEvent } from '@/hooks/useEventBus';
import useUrlQueryUpdate from '@/hooks/useUrlQueryUpdate';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import Fallback from '@/components/ui/pages/user-management/Fallback';
import Button from '@/components/ui/common/elements/input/Button/Index';
import EmptyList from '@/components/ui/pages/user-management/EmptyList';
import PageContentLayout from '@/components/ui/common/page-content-layout/Index';
import { getSiteUsersAction, setSiteUserFormAction } from '@/store/users/action';
import SecuredRoleBasedAccess from '@/components/ui/HOC/secured-role-based-access/Index';
import UserManagementList from '@/components/ui/pages/user-management/UserManagementList';
import UserManagementForm from '@/components/ui/pages/user-management/UserManagementForm';
import PageSkeleton, { skeletonType } from '@/components/ui/common/loader/page-skeleton/Index';
import { RootState, useAppDispatch, useAppSelector, useTranslation, useSelectedWebsite } from '@/store';
import { Dialog, PageButtonContainer } from '@/components/ui/pages/user-management/styles/PageContent.style';

const PageContent = () => {
    const { formState, isUserManagementLoading, users, orgLevelRoles, siteLevelRoles } = useAppSelector((state: RootState) => state.usersState);
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const selectedWebsite = useSelectedWebsite();

    useUrlQueryUpdate();

    useEffect(() => {
        if (selectedWebsite.siteId &&
            ([UserRole.ROLE_SUPERUSER, UserRole.ROLE_DEVELOPER].some(role => orgLevelRoles?.includes(role))
                || [UserRole.ROLE_BILLING].some(role => siteLevelRoles?.includes(role)))
        ) {
            appDispatch(getSiteUsersAction());
        }

    }, [appDispatch, selectedWebsite, orgLevelRoles, siteLevelRoles]);

    const openCreateForm = () => appDispatch(setSiteUserFormAction({ type: 'OPEN_CREATE_FORM' }));
    const closeForm = () => {
        appDispatch(setSiteUserFormAction({ type: formState.edited ? 'OPEN_DISCARD_DIALOG' : 'CLOSE_FORM' }));
    };

    return (
        <PageContentLayout>
            <PageSkeleton loading={!Boolean(orgLevelRoles || false)} type={skeletonType.TABLE_WITH_SEARCH_SKELETON}>
                <SecuredRoleBasedAccess
                    orgRoles={[UserRole.ROLE_SUPERUSER, UserRole.ROLE_DEVELOPER]}
                    siteRoles={[UserRole.ROLE_BILLING]}
                    fallback={<Fallback />}
                >
                    <PageSkeleton loading={isUserManagementLoading} type={skeletonType.TABLE_WITH_SEARCH_SKELETON}>
                        <>
                            <PageButtonContainer>
                                <Button
                                    startIcon={<Icons.Add />}
                                    variant="contained"
                                    onClick={openCreateForm}
                                    data-automationtestid='addbutton'
                                >
                                    {translations.userManagement!.addUserManagementButtonLabel}
                                </Button>
                            </PageButtonContainer>
                            <Box sx={{ width: '100%' }}>
                                {users.length > 0 ? (
                                    <UserManagementList />
                                ) : (
                                    <EmptyList />
                                )}
                            </Box>
                            <Dialog
                                open={formState.openDialog}
                                title={
                                    formState.formType === 'create'
                                        ? translations.userManagement!.addNewUserFormTitleLabel
                                        : translations.userManagement!.editUserFormTitleLabel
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
                                <UserManagementForm />
                            </Dialog>
                        </>
                    </PageSkeleton>
                </SecuredRoleBasedAccess>
            </PageSkeleton>
        </PageContentLayout>

    );
};

export default PageContent;
