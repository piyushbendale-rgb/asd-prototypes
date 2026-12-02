import React from 'react';
import delay from 'lodash/delay';
import { useRouter } from 'next/router';
import { useAppDispatch, useTranslation } from '@/store';
import DeleteDialog from '@/components/ui/common/action-dialog/Index';
import { setEncodedAccessTokenAction } from '@/store/insights/action';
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
            appDispatch(setEncodedAccessTokenAction(null));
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
                title={translations.googleAnalyticsConfigurations!.revokeAccessDialogTitle}
                agreeText={translations.googleAnalyticsConfigurations!.revokeAccessDialogAgreeText}
                disagreeText={translations.googleAnalyticsConfigurations!.revokeAccessDialogDisagreeText}
                confirmationText={translations.googleAnalyticsConfigurations!.revokeAccessDialogConfirmationText}
            />
        );
    };

export default RevokeAccessDialog;
