import React from 'react';
import { Typography } from '@mui/material';
import { UserRole } from '@/enums/user-roles';
import { ServicePlan } from '@/models/ServicePlan';
import Icons from '@/components/ui/common/elements/Icons';
import AdminButton from '@/components/ui/common/admin-button/Index';
import { updateServicePlanAction } from '@/store/service-plan/action';
import SecuredRoleBasedAccess from '@/components/ui/HOC/secured-role-based-access/Index';
import { useTranslation, useSelectedWebsite, useAppSelector, RootState, useAppDispatch } from '@/store';
import { Content, Header, Heading, Row, CardSection, Container } from '@/components/ui/pages/my-account/styles/AccountDetails.style';

const AccountDetails: React.FC = () => {
  const { translations } = useTranslation();
  const selectedWebsite = useSelectedWebsite();
  const appDispatch = useAppDispatch();
  const { servicePlan } = useAppSelector((state: RootState) => state.servicePlanState);
  const { isSessionRefreshLoading } = useAppSelector((state: RootState) => state.authState);

  const handleToggle = () => {
    const updatedServicePlan = {
      ...servicePlan,
      overrideBillingLockout: !servicePlan?.overrideBillingLockout,
    };
    appDispatch(updateServicePlanAction(updatedServicePlan as ServicePlan));
  };

  return (
    <Container>
      <Content>
        <Header>
          <Heading>
            {translations.myAccount!.accountDetailsSectionHeadingLabel}
          </Heading>
          <SecuredRoleBasedAccess orgRoles={[UserRole.ROLE_BILLING_ADMIN]}>
            <AdminButton
              variant={servicePlan?.overrideBillingLockout ? 'outlined' : 'contained'}
              onClick={handleToggle}
              disabled={((!servicePlan?.companyId && !servicePlan?.subscriptionId) || isSessionRefreshLoading) ?? false}
              startIcon={<Icons.LockOutlined />}
            >
              {servicePlan?.overrideBillingLockout ? translations.myAccount!.disableLockoutOverrideButtonLabel : translations.myAccount!.enableLockoutOverrideButtonLabel}
            </AdminButton>
          </SecuredRoleBasedAccess>
        </Header>

        <Row>
          <CardSection>
            <Typography>{translations.myAccount!.websiteLabel}</Typography>
            <Typography>{selectedWebsite.name}</Typography>
          </CardSection>

          <CardSection>
            <Typography>{translations.myAccount!.siteIdLabel}</Typography>
            <Typography>{selectedWebsite.siteId}</Typography>
          </CardSection>
        </Row>
      </Content>
    </Container>
  );
};

export default AccountDetails;
