import { Box } from '@mui/material';
import { User } from '@/models/User';
import React, { useState } from 'react';
import { NotificationType } from '@/enums/notification-type';
import { openSnackbarAction } from '@/store/snackbar/action';
import { ProcessedError } from '@/store/responseHandling/action';
import Switch from '@/components/ui/common/elements/input/Switch';
import StaticAlertBar from '@/components/ui/common/static-alert-bar/Index';
import PageContentLayout from '@/components/ui/common/page-content-layout/Index';
import { updateMyAccountUserAction } from '@/store/users/my-account-user-action';
import PageSkeleton, { skeletonType } from '@/components/ui/common/loader/page-skeleton/Index';
import { RootState, useAppSelector, useTranslation, useSelectedWebsite, useAppDispatch, useUser } from '@/store';
import { SwitchBox, SectionTitle, Section, SectionSubTitle, Container, Content } from '@/components/ui/pages/my-account/styles/NotificationSettingsContent.style';

export type FormData = Pick<User, 'email' | 'firstName' | 'lastName' | 'timezoneIdentifier' | 'roles' | 'notificationSubscriptions'>;


const NotificationSettingsContent = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const { isLoading, myAccountUser } = useAppSelector((state: RootState) => state.usersState);
    const { isLoading: isServicePlanloading } = useAppSelector((state: RootState) => state.servicePlanState);
    const { isLoading: isSiteLoading } = useAppSelector((state: RootState) => state.websitesState);
    const [loadingTypes, setLoadingTypes] = useState<Set<NotificationType>>(new Set());
    const selectedWebsite = useSelectedWebsite();
    const currentUser = useUser();

    const isWebsiteIncluded = !!currentUser?.websites?.[selectedWebsite?.siteId];

    const handleChange = async (
        event: React.ChangeEvent<HTMLInputElement>,
        type: NotificationType
    ): Promise<void> => {
        const enabled = event.target.checked;

        const notificationSubscriptions =
            myAccountUser?.notificationSubscriptions?.[selectedWebsite?.siteId] ?? [];

        const updatedNotifications = [...notificationSubscriptions];

        if (enabled) {
            if (!updatedNotifications.includes(type)) {
                updatedNotifications.push(type);
            }
        } else {
            const index = updatedNotifications.indexOf(type);
            if (index > -1) {
                updatedNotifications.splice(index, 1);
            }
        }

        setLoadingTypes(prev => new Set(prev).add(type));
        try {
            await appDispatch(updateMyAccountUserAction(
                {
                    ...myAccountUser!,
                    notificationSubscriptions: {
                        ...(myAccountUser?.notificationSubscriptions ?? {}),
                        [selectedWebsite?.siteId]: updatedNotifications
                    }
                }
            ));
        } catch (error) {
            const { errorStringSet } = error as ProcessedError;
            appDispatch(openSnackbarAction('error', errorStringSet));
        } finally {
            setLoadingTypes(prev => {
                const newLoadingTypes = new Set(prev);
                newLoadingTypes.delete(type);
                return newLoadingTypes;
            });
        }
    };


    return (
        <PageContentLayout>
            <PageSkeleton
                loading={isLoading || isSiteLoading || isServicePlanloading}
                type={skeletonType.TABLE_WITH_SEARCH_SKELETON}
            >
                <Container>
                    <StaticAlertBar
                        open={!isWebsiteIncluded}
                        message={translations.myAccount!.notificationUserNotAssociatedMessage
                            ?.replace('_website_', selectedWebsite?.name)
                        }
                    />
                    <Content>
                        <Section>
                            <SwitchBox sx={{ border: 'none' }}>
                                <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                                    <SectionTitle>{translations.myAccount!.indexingSuccessNotificationHeadingLabel}</SectionTitle>
                                    <SectionSubTitle>{translations.myAccount!.indexingSuccessNotificationSubHeadingLabel.replace('__website__', selectedWebsite.name)}</SectionSubTitle>
                                </Box>
                                <Box sx={{ p: 1.5 }}>
                                    <Switch
                                        labelPlacement='start'
                                        id='searchQueryPriceDetection'
                                        disabled={!isWebsiteIncluded}
                                        checked={myAccountUser?.notificationSubscriptions?.[selectedWebsite?.siteId]?.includes(NotificationType.INDEXING_COMPLETE)}
                                        isLoading={loadingTypes.has(NotificationType.INDEXING_COMPLETE)}
                                        onChange={event =>
                                            handleChange(event, NotificationType.INDEXING_COMPLETE)
                                        }
                                    />
                                </Box>
                            </SwitchBox>

                        </Section>
                        <Section>
                            <SwitchBox sx={{ border: 'none' }}>
                                <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                                    <SectionTitle>{translations.myAccount!.indexingFailureNotificationHeadingLabel}</SectionTitle>
                                    <SectionSubTitle>{translations.myAccount!.indexingFailureNotificationSubHeadingLabel.replace('__website__', selectedWebsite.name)}</SectionSubTitle>
                                </Box>
                                <Box sx={{ p: 1.5 }}>
                                    <Switch
                                        labelPlacement='start'
                                        id='searchQueryPriceDetection'
                                        disabled={!isWebsiteIncluded}
                                        checked={myAccountUser?.notificationSubscriptions?.[selectedWebsite?.siteId]?.includes(NotificationType.INDEXING_FAILURE)}
                                        isLoading={loadingTypes.has(NotificationType.INDEXING_FAILURE)}
                                        onChange={event =>
                                            handleChange(event, NotificationType.INDEXING_FAILURE)
                                        }
                                    />
                                </Box>
                            </SwitchBox>
                        </Section>
                        {
                            myAccountUser?.notificationSubscriptions?.[selectedWebsite?.siteId]?.includes(NotificationType.INDEXING_FAILURE) && (
                                <Section>
                                    <SwitchBox sx={{ border: 'none' }}>
                                        <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                                            <SectionTitle>{translations.myAccount!.allFailuresNotificationHeadingLabel}</SectionTitle>
                                            <SectionSubTitle>{translations.myAccount!.allFailuresNotificationSubHeadingLabel}</SectionSubTitle>
                                        </Box>
                                        <Box sx={{ p: 1.5 }}>
                                            <Switch
                                                labelPlacement='start'
                                                id='searchQueryPriceDetection'
                                                disabled={!isWebsiteIncluded}
                                                checked={myAccountUser?.notificationSubscriptions?.[selectedWebsite?.siteId]?.includes(NotificationType.INDEXING_FAILURE_TRANSIENT)}
                                                isLoading={loadingTypes.has(NotificationType.INDEXING_FAILURE_TRANSIENT)}
                                                onChange={event =>
                                                    handleChange(event, NotificationType.INDEXING_FAILURE_TRANSIENT)
                                                }
                                            />
                                        </Box>
                                    </SwitchBox>
                                </Section>
                            )
                        }
                    </Content>
                </Container>
            </PageSkeleton>
        </PageContentLayout>
    );
};

export default NotificationSettingsContent;
