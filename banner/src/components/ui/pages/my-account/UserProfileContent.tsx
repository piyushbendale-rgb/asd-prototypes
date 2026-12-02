import React from 'react';
import theme from '@/components/theme';
import { UserRole } from '@/enums/user-roles';
import { CircularProgress } from '@mui/material';
import Icons from '@/components/ui/common/elements/Icons';
import { refreshSessionAction } from '@/store/auth/action';
import AccountForm from '@/components/ui/pages/my-account/AccountForm';
import Button from '@/components/ui/common/elements/input/Button/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';
import PageContentLayout from '@/components/ui/common/page-content-layout/Index';
import SecuredRoleBasedAccess from '@/components/ui/HOC/secured-role-based-access/Index';
import PageSkeleton, { skeletonType } from '@/components/ui/common/loader/page-skeleton/Index';
import { RootState, useAppSelector, useTranslation, useSelectedWebsite, useAppDispatch } from '@/store';
import { Container, Content, Billing, Warning } from '@/components/ui/pages/my-account/styles/UserProfileContent.style';

const UserProfileContent = () => {
    const appDispatch = useAppDispatch();
    const { siteId } = useSelectedWebsite();
    const { translations } = useTranslation();
    const { isLoading } = useAppSelector((state: RootState) => state.usersState);
    const { servicePlan, isLoading: isServicePlanloading } = useAppSelector((state: RootState) => state.servicePlanState);
    const { isSessionRefreshLoading } = useAppSelector((state: RootState) => state.authState);
    const { isLoading: isSiteLoading } = useAppSelector((state: RootState) => state.websitesState);

    const handleClick = async () => {
        await appDispatch(refreshSessionAction());
        window.open(
            `${process.env.NEXT_PUBLIC_AUTH_API_BASE_URL}/external/${siteId}/chargebee`,
            '_blank',
            'noopener,noreferrer'
        );
    };

    return (
        <PageContentLayout>
            <PageSkeleton
                loading={isLoading || isSiteLoading || isServicePlanloading}
                type={skeletonType.TABLE_WITH_SEARCH_SKELETON}
            >
                <Container>
                    <Content>
                        <AccountForm />
                        <SecuredRoleBasedAccess orgRoles={[UserRole.ROLE_SUPERUSER, UserRole.ROLE_DEVELOPER]} siteRoles={[UserRole.ROLE_BILLING]}>
                            <Billing>
                                <Typography>{translations.myAccount!.myAccountBillingTitle}</Typography>
                                <Typography>{translations.myAccount!.myAccountBillingSubTitle}</Typography>
                                <Button
                                    variant='contained'
                                    onClick={handleClick}
                                    disabled={((!servicePlan?.companyId && !servicePlan?.subscriptionId) || isSessionRefreshLoading) ?? false}
                                    endIcon={isSessionRefreshLoading
                                        ? <CircularProgress size={18} sx={{ color: theme.palette.black.light2 }} />
                                        : <Icons.OpenInNewOutlined />}
                                >
                                    {translations.myAccount!.myAccountBillingButton}
                                </Button>
                                {(!servicePlan?.companyId && !servicePlan?.subscriptionId) &&
                                    <Warning>{translations.myAccount!.myAccountBillingWarningText}</Warning>
                                }
                            </Billing>
                        </SecuredRoleBasedAccess>
                    </Content>
                </Container>
            </PageSkeleton>
        </PageContentLayout>
    );
};

export default UserProfileContent;
