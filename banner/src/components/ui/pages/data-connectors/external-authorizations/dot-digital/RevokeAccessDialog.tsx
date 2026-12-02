import React from 'react';
import delay from 'lodash/delay';
import { useRouter } from 'next/router';
import { useAppDispatch, useTranslation } from '@/store';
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
            await appDispatch(revokeExternalAuthorizationAction(authId));
            setLoading(false);
            handleClose();
            delay(() => router.push('/data-connectors/external-authorizations'), 300);
        };

        const handleClose = () => setOpenDialog(false);

        return (
            <DeleteDialog
                loading={loading}
                openDialog={openDialog}
                handleClose={handleClose}
                handleAction={handleDeleteField}
                title={translations.dotDigital!.revokeAccessDialogTitle}
                agreeText={translations.dotDigital!.revokeAccessDialogAgreeText}
                disagreeText={translations.dotDigital!.revokeAccessDialogDisagreeText}
                confirmationText={translations.dotDigital!.revokeAccessDialogConfirmationText}
            />
        );
    };

export default RevokeAccessDialog;
