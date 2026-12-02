import React from 'react';
import delay from 'lodash/delay';
import { useRouter } from 'next/router';
import { useAppDispatch, useTranslation } from '@/store';
import { openSnackbarAction } from '@/store/snackbar/action';
import { ProcessedError } from '@/store/responseHandling/action';
import DeleteDialog from '@/components/ui/common/action-dialog/Index';
import { revokeExternalAuthorizationAction } from '@/store/external-authorizations/action';

const RevokeAccessDialog: React.FC<
    {
        authId: number;
        openDialog: boolean;
        setOpenDialog: React.Dispatch<React.SetStateAction<boolean>>
    }
> = (
    {
        authId,
        openDialog,
        setOpenDialog
    }
) => {
        const [loading, setLoading] = React.useState(false);
        const { translations } = useTranslation();
        const appDispatch = useAppDispatch();
        const router = useRouter();

        const handleDeleteField = async () => {
            setLoading(true);
            try {
                await appDispatch(revokeExternalAuthorizationAction(authId));
                setLoading(false);
                delay(() => router.push('/data-connectors/external-authorizations'), 300);
            } catch (error) {
                const { errorStringSet } = error as ProcessedError;
                appDispatch(openSnackbarAction('error', errorStringSet));
            } finally {
                handleClose();
                setLoading(false);
            }
        };

        const handleClose = () => setOpenDialog(false);

        return (
            <DeleteDialog
                loading={loading}
                openDialog={openDialog}
                handleClose={handleClose}
                handleAction={handleDeleteField}
                title={translations.klaviyo!.revokeAccessDialogTitle}
                agreeText={translations.klaviyo!.revokeAccessDialogAgreeText}
                disagreeText={translations.klaviyo!.revokeAccessDialogDisagreeText}
                confirmationText={translations.klaviyo!.revokeAccessDialogConfirmationText}
            />
        );
    };

export default RevokeAccessDialog;
