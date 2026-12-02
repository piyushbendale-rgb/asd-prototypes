import React from 'react';
import delay from 'lodash/delay';
import { useRouter } from 'next/router';
import Link from '@/components/ui/common/link/Index';
import { useAppDispatch, useTranslation } from '@/store';
import Icons from '@/components/ui/common/elements/Icons';
import { openSnackbarAction } from '@/store/snackbar/action';
import { ProcessedError } from '@/store/responseHandling/action';
import ActionDialog from '@/components/ui/common/action-dialog/Index';
import { ExternalConnectorTypes } from '@/enums/external-connector-types';
import ReplaceStringKeyword from '@/components/ui/common/replace-string-keyword/Index';
import { revokeExternalAuthorizationAction } from '@/store/external-authorizations/action';
import { LinkBlock, AgreeText } from '@/components/ui/pages/data-connectors/external-authorizations/attentive/styles/RevokeAccessDialog.style';

const RevokeAccessDialog: React.FC<
    {
        authId: number;
        openDialog: boolean;
        setOpenDialog: React.Dispatch<React.SetStateAction<boolean>>
        provider?: ExternalConnectorTypes;
    }
> = (
    {
        authId,
        openDialog,
        setOpenDialog,
        provider
    }
) => {
        const [loading, setLoading] = React.useState(false);
        const [revokeSuccessDialog, setRevokeSuccessDialog] = React.useState(false);
        const { translations } = useTranslation();
        const appDispatch = useAppDispatch();
        const router = useRouter();

        const handleDeleteField = async () => {
            setLoading(true);
            try {
                await appDispatch(revokeExternalAuthorizationAction(authId, provider));
                setLoading(false);
                setRevokeSuccessDialog(true);
            } catch (error) {
                const { errorStringSet } = error as ProcessedError;
                appDispatch(openSnackbarAction('error', errorStringSet));
            } finally {
                handleClose();
                setLoading(false);
            }
        };
        const handleRevokeSuccess = () => {
            delay(() => {
                window.open('https://ui.attentivemobile.com/integrations', '_blank', 'noopener,noreferrer');
            }, 300);
        };

        const handleClose = () => setOpenDialog(false);
        const handleRevokeClose = () => {
            setRevokeSuccessDialog(false);
            handleClose();
            delay(() => router.push('/data-connectors/external-authorizations'), 300);
        };

        return (
            <>
                {/* DELETE CONFIRMATION */}
                <ActionDialog
                    loading={loading}
                    openDialog={openDialog}
                    handleClose={handleClose}
                    handleAction={handleDeleteField}
                    title={translations.attentive!.revokeAccessDialogTitle}
                    agreeText={translations.attentive!.revokeAccessDialogAgreeText}
                    disagreeText={translations.attentive!.revokeAccessDialogDisagreeText}
                    confirmationText={translations.attentive!.revokeAccessDialogConfirmationText}
                />
                {/* SUCCESS DIALOG */}
                <ActionDialog
                    loading={loading}
                    openDialog={revokeSuccessDialog}
                    handleClose={handleRevokeClose}
                    handleAction={handleRevokeSuccess}
                    title={translations.attentive!.revokeAccessSuccessfulDialogTitle}
                    agreeText={
                        <AgreeText>
                            {translations.attentive!.revokeAccessSuccessfulDialogAgreeText}
                            <Icons.OpenInNewOutlined fontSize="small" />
                        </AgreeText>
                    }
                    disagreeText={translations.attentive!.revokeAccessSuccessfulDialogDisagreeText}
                    confirmationText={
                        <LinkBlock>
                            <ReplaceStringKeyword
                                inputText={translations.attentive!.revokeAccessSuccessfulDialogConfirmationText ?? ''}
                                searchText='__LINK__'>
                                <Link
                                    href={translations.attentive!.revokeAccessSuccessfulDialogConfirmationTextLink}
                                    target='_blank'
                                    label={translations.attentive!.revokeAccessSuccessfulDialogConfirmationTextLinkText}
                                    showUnderline={true}
                                />
                            </ReplaceStringKeyword>
                        </LinkBlock>
                    }
                />
            </>
        );
    };

export default RevokeAccessDialog;
