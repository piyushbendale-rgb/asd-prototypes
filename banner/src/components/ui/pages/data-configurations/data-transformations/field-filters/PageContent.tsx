import React from 'react';
import { UserRole } from '@/enums/user-roles';
import { emitEvent } from '@/hooks/useEventBus';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import AdminButton from '@/components/ui/common/admin-button/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { useAppDispatch, useAppSelector, RootState, useTranslation } from '@/store';
import SecuredRoleBasedAccess from '@/components/ui/HOC/secured-role-based-access/Index';
import { setCurrentFieldFilterAction, setFormAction } from '@/store/field-filters/action';
import EmptyList from '@/components/ui/pages/data-configurations/data-transformations/field-filters/EmptyList';
import FieldFilterList from '@/components/ui/pages/data-configurations/data-transformations/field-filters/FieldFilterList';
import FieldFilterForm from '@/components/ui/pages/data-configurations/data-transformations/field-filters/FieldFilterForm';
import { Dialog, TabContentBox } from '@/components/ui/pages/data-configurations/data-transformations/field-filters/styles/PageContent.style';

const PageContent = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const { formState, fieldFilters } = useAppSelector((state: RootState) => state.fieldFiltersState);

    const openCreateForm = () => {
        appDispatch(setFormAction({ type: 'OPEN_CREATE_FORM' }));
        appDispatch(setCurrentFieldFilterAction(null));
    };

    const closeForm = () => {
        appDispatch(setFormAction({ type: formState.edited ? 'OPEN_DISCARD_DIALOG' : 'CLOSE_FORM' }));
    };

    return (
        <>
            <TabContentBox>
                <Box>
                    <Typography data-automationtestid='content-title'>
                        {translations.fieldFilters!.tabPanelHeaderLabel}
                    </Typography>
                    <Typography data-automationtestid='content-subtitle'>
                        {translations.fieldFilters!.tabPanelSubheaderLabel}
                    </Typography>
                </Box>
                <SecuredRoleBasedAccess orgRoles={[UserRole.ROLE_SUPERUSER, UserRole.ROLE_DEVELOPER]}>
                    <AdminButton
                        variant='contained'
                        endIcon={<Icons.Add />}
                        onClick={openCreateForm}
                        startIcon={<Icons.LockOutlined />}
                        data-automationtestid='addbutton'
                    >
                        {translations.fieldFilters!.addFilterButtonLabel}
                    </AdminButton>
                </SecuredRoleBasedAccess>
            </TabContentBox>

            {fieldFilters.length > 0 ? (
                <FieldFilterList />
            ) : (
                <EmptyList />
            )}

            <Dialog
                open={formState.openDialog}
                title={
                    formState.formType === 'edit'
                        ? translations.fieldFilters!.createFormEditTitle
                        : translations.fieldFilters!.createFormCreateTitle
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
                <FieldFilterForm />
            </Dialog>
        </>
    );
};

export default PageContent;
