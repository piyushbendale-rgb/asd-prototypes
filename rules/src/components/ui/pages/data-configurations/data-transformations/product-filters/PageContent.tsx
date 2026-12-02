import React from 'react';
import { UserRole } from '@/enums/user-roles';
import { emitEvent } from '@/hooks/useEventBus';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import AdminButton from '@/components/ui/common/admin-button/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { useAppDispatch, useAppSelector, RootState, useTranslation } from '@/store';
import SecuredRoleBasedAccess from '@/components/ui/HOC/secured-role-based-access/Index';
import { setCurrentProductFilterAction, setFormAction } from '@/store/product-filters/action';
import EmptyList from '@/components/ui/pages/data-configurations/data-transformations/product-filters/EmptyList';
import ProductFilterList from '@/components/ui/pages/data-configurations/data-transformations/product-filters/ProductFilterList';
import ProductFilterForm from '@/components/ui/pages/data-configurations/data-transformations/product-filters/ProductFilterForm';
import { Dialog, TabContentBox } from '@/components/ui/pages/data-configurations/data-transformations/product-filters/styles/PageContent.style';

const PageContent = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const { formState, productFilters } = useAppSelector((state: RootState) => state.productFiltersState);

    const openCreateForm = () => {
        appDispatch(setFormAction({ type: 'OPEN_CREATE_FORM' }));
        appDispatch(setCurrentProductFilterAction(null));
    };

    const closeForm = () => {
        appDispatch(setFormAction({ type: formState.edited ? 'OPEN_DISCARD_DIALOG' : 'CLOSE_FORM' }));
    };

    return (
        <>
            <TabContentBox>
                <Box>
                    <Typography data-automationtestid='content-title'>
                        {translations.productFilters!.tabPanelHeaderLabel}
                    </Typography>
                    <Typography data-automationtestid='content-subtitle'>
                        {translations.productFilters!.tabPanelSubheaderLabel}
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
                        {translations.productFilters!.addFilterButtonLabel}
                    </AdminButton>
                </SecuredRoleBasedAccess>
            </TabContentBox>

            {productFilters.length > 0 ? (
                <ProductFilterList />
            ) : (
                <EmptyList />
            )}

            <Dialog
                open={formState.openDialog}
                title={
                    formState.formType === 'edit'
                        ? translations.productFilters!.createFormEditTitle
                        : translations.productFilters!.createFormCreateTitle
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
                <ProductFilterForm />
            </Dialog>
        </>
    );
};

export default PageContent;
