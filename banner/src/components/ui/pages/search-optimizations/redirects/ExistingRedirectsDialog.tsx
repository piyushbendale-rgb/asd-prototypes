import React, { useState } from 'react';
import { openSnackbarAction } from '@/store/snackbar/action';
import { ProcessedError } from '@/store/responseHandling/action';
import AlertDialog from '@/components/ui/common/action-dialog/Index';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import { getRedirectsAction, setExistingtDialogAction, updateRedirectsAction } from '@/store/redirects/action';

const ExistingRedirectsDialog: React.FC = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const [isSaving, setIsSaving] = useState(false);
    const { existingRedirectsDialogState, currentRedirects } = useAppSelector((state: RootState) => state.redirectsState);

    const closeExistDialog = () => appDispatch(setExistingtDialogAction({ type: 'CLOSE_DIALOG' }));

    const handleAction = async () => {
        try {
            setIsSaving(true);
            if (!currentRedirects) return;
            const { id, ...redirectWithoutId } = currentRedirects;
            const encodedId = encodeURIComponent(id ?? 0);
            await appDispatch(updateRedirectsAction(encodedId, redirectWithoutId));
        } catch (error) {
            const { errorStringSet } = error as ProcessedError;
            appDispatch(openSnackbarAction('error', errorStringSet));
            await appDispatch(getRedirectsAction());
        } finally {
            setIsSaving(false);
            closeExistDialog();
        }
    };

    return (
        <AlertDialog
            loading={isSaving}
            openDialog={existingRedirectsDialogState.openDialog}
            handleClose={closeExistDialog}
            handleAction={handleAction}
            title={translations.redirects!.existingRedirectUpdateDialogTitle}
            disagreeText={translations.redirects!.existingRedirectUpdateDialogDisagreeText}
            agreeText={translations.redirects!.existingRedirectUpdateDialogAgreeText}
            confirmationText={translations.redirects!.existingRedirectUpdateDialogContentText}
        />
    );
};

export default ExistingRedirectsDialog;
