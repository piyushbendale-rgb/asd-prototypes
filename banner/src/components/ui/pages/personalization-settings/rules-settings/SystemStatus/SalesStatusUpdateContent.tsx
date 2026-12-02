import dayjs from 'dayjs';
import { Box } from '@mui/material';
import React, { useState } from 'react';
import { UserRole } from '@/enums/user-roles';
import Link from '@/components/ui/common/link/Index';
import Icons from '@/components/ui/common/elements/Icons';
import { FeedFormatType } from '@/enums/feed-format-type';
import AdminButton from '@/components/ui/common/admin-button/Index';
import AlertDialog from '@/components/ui/common/action-dialog/Index';
import { SalesExtractionStatus } from '@/enums/sales-extraction-status';
import { startPullSalesFromPlatformAction } from '@/store/boost-admin/action';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import ReplaceStringKeyword from '@/components/ui/common/replace-string-keyword/Index';
import SecuredRoleBasedAccess from '@/components/ui/HOC/secured-role-based-access/Index';
import CircularProgress from '@/components/ui/common/elements/feedback/Progress/CircularProgress';
import { Heading, StatusLabel, Container, ContentSection, ButtonSection } from '@/components/ui/pages/personalization-settings/rules-settings/SystemStatus/styles/SalesStatusUpdateContent.style';

const SalesStatusUpdateContent: React.FC = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const { pullSalesFromData } = useAppSelector(state => state.boostAdminState);
    const [pullSalesStatusDialogOpen, setPullSalesStatusDialogOpen] = useState<boolean>(false);
    const [isPullSalesUnavailableDialogOpen, setIsPullSalesUnavailableDialogOpen] = useState<boolean>(false);
    const { firstFeed } = useAppSelector((state: RootState) => state.feedsState);

    const handlePullSalesStatusUpdate = async () => {
        await appDispatch(startPullSalesFromPlatformAction());
        setPullSalesStatusDialogOpen(false);
    };

    return (
        <Container>
            <ContentSection>
                <Heading>{translations.personalizationSettings!.salesUpdateSectionHeading}</Heading>
                <StatusLabel>
                    {translations.personalizationSettings!.currentStatusLabel}
                    <span>
                        {
                            (
                                translations.personalizationSettings?.[
                                `salesStatusUpdate-${pullSalesFromData?.status}`
                                ] ?? translations.personalizationSettings!.lastStatusNotAvailableLabel
                            )
                                ?.replace('__num_sales__', String(pullSalesFromData?.numSalesPulled ?? 0))
                                ?.replace('__failed_months__', String(pullSalesFromData?.numFailedMonths ?? 0))
                                ?.replace('__duration__', String(pullSalesFromData?.duration ?? 0))
                        }
                    </span>
                </StatusLabel>
                <StatusLabel>
                    {translations.personalizationSettings!.lastUpdatedLabel}
                    <span>
                        {pullSalesFromData?.completedAt
                            ? dayjs(pullSalesFromData?.completedAt).local().format('MMM DD, YYYY, hh:mm A')
                            : translations.personalizationSettings!.lastUpdateNotAvailableLabel}
                    </span>
                </StatusLabel>
            </ContentSection>
            <SecuredRoleBasedAccess orgRoles={[UserRole.ROLE_SUPERUSER, UserRole.ROLE_DEVELOPER]}>
                {[
                    FeedFormatType.SHOPIFY,
                    FeedFormatType.BIG_COMMERCE,
                    FeedFormatType.ADOBE_COMMERCE
                ].includes(firstFeed?.format as FeedFormatType)
                    && (
                        <ButtonSection>
                            <Box>
                                <AdminButton
                                    variant="outlined"
                                    onClick={() =>
                                        firstFeed.format === FeedFormatType.SHOPIFY && !firstFeed.shopifyElevatedToken
                                            ? setIsPullSalesUnavailableDialogOpen(true)
                                            : setPullSalesStatusDialogOpen(true)
                                    }
                                    startIcon={[
                                        SalesExtractionStatus.QUEUED_FOR_ORCHESTRATION,
                                        SalesExtractionStatus.RUNNING
                                    ].includes(pullSalesFromData.status)
                                        ? <CircularProgress size={14} style={{ marginRight: 8 }} />
                                        : <Icons.LockOutlined />
                                    }
                                    disabled={
                                        [
                                            SalesExtractionStatus.QUEUED_FOR_ORCHESTRATION,
                                            SalesExtractionStatus.RUNNING
                                        ].includes(pullSalesFromData.status)
                                    }
                                >
                                    {[
                                        SalesExtractionStatus.QUEUED_FOR_ORCHESTRATION,
                                        SalesExtractionStatus.RUNNING
                                    ].includes(pullSalesFromData.status)
                                        ? translations.personalizationSettings!.pullingDataStateButtonLabel
                                        : translations.personalizationSettings!.pullSalesDataButtonLabel}
                                </AdminButton>
                            </Box>
                        </ButtonSection>
                    )
                }

                <AlertDialog
                    loading={false}
                    openDialog={pullSalesStatusDialogOpen}
                    handleClose={(() => setPullSalesStatusDialogOpen(false))}
                    handleAction={handlePullSalesStatusUpdate}
                    title={translations.personalizationSettings!.salesUpdateDialogConfirmationTitle}
                    disagreeText={translations.personalizationSettings!.salesUpdateDialogConfirmationDisagreeText}
                    agreeText={translations.personalizationSettings!.salesUpdateDialogConfirmationAgreeTextForStart}
                    confirmationText={translations.personalizationSettings!.salesUpdateDialogConfirmationText}
                />

                <AlertDialog
                    loading={false}
                    openDialog={isPullSalesUnavailableDialogOpen}
                    handleClose={(() => setIsPullSalesUnavailableDialogOpen(false))}
                    handleAction={(() => handlePullSalesStatusUpdate)}
                    title={translations.personalizationSettings!.unableToPullSalesDataDialogTitle}
                    disabled={true}
                    disagreeText={translations.personalizationSettings!.salesUpdateDialogConfirmationDisagreeText}
                    agreeText={translations.personalizationSettings!.salesUpdateDialogConfirmationAgreeTextForStart}
                    confirmationText={
                        <ReplaceStringKeyword
                            inputText={translations.personalizationSettings!.unableToPullSalesDataDialogMessage}
                            searchText='__LINK__'>
                            <Box sx={{ display: 'inline-block' }}>
                                <Link
                                    href='/data-connectors/data-sources/shopify'
                                    target='_blank'
                                    label={translations.personalizationSettings!.pullSalesUnavailableLinkText}
                                />
                            </Box>
                        </ReplaceStringKeyword>
                    }
                />
            </SecuredRoleBasedAccess>
        </Container>
    );
};

export default SalesStatusUpdateContent;
