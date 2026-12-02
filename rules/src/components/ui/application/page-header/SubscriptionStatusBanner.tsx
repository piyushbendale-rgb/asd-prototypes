import React from 'react';
import { RootState, useAppSelector, useTranslation } from '@/store';
import { SubscriptionStatusType, DunningStatusType } from '@/enums/subscription-status-types';
import { Container, Text } from '@/components/ui/application/page-header/styles/SubscriptionStatusBanner.style';

export const SubscriptionStatusBanner: React.FC = () => {
    const { translations } = useTranslation();
    const { servicePlan } = useAppSelector((state: RootState) => state.servicePlanState);

    return (
        <Container
            isCancelled={
                !servicePlan?.overrideBillingLockout &&
                servicePlan?.subscriptionStatus === SubscriptionStatusType.CANCELLED
            }
            isServiceInactive={
                servicePlan?.overrideBillingLockout ||
                [SubscriptionStatusType.PAUSED, SubscriptionStatusType.CANCELLED].includes(servicePlan?.subscriptionStatus ?? SubscriptionStatusType.ACTIVE) ||
                servicePlan?.dunningStatus === DunningStatusType.PAYMENT_DUE
            }
        >
            <Text>
                {(() => {
                    let content = null;

                    if (servicePlan?.overrideBillingLockout) {
                        content = (
                            <>
                                {translations.myAccount?.accountUnlocked}
                                {translations.myAccount?.accountUnlockedMessageText}
                            </>
                        );
                    } else if (
                        [SubscriptionStatusType.PAUSED, SubscriptionStatusType.CANCELLED]
                            .includes(servicePlan?.subscriptionStatus ?? SubscriptionStatusType.ACTIVE)
                    ) {
                        content = (
                            <>
                                {translations.myAccount?.[`account-${servicePlan?.subscriptionStatus}`]}
                                {translations.myAccount?.[`account-${servicePlan?.subscriptionStatus}-messageText`]}
                            </>
                        );
                    } else if (servicePlan?.dunningStatus === DunningStatusType.PAYMENT_DUE) {
                        content = (
                            <>
                                {translations.myAccount?.[servicePlan?.dunningStatus]}
                                {translations.myAccount?.[`${servicePlan?.dunningStatus}-messageText`]}
                            </>
                        );
                    }

                    return content;
                })()}
            </Text>
        </Container>
    );
};
