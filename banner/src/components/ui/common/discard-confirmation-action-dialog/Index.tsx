import React from 'react';
import ActionDialog from '@/components/ui/common/action-dialog/Index';

const DiscardConfirmationActionDialog: React.FC<
    {
        openDialog: boolean;
        handleClose: () => void;
        handleAction: () => void;
        title: string,
        disagreeText: string,
        agreeText: string,
        confirmationText: string | React.ReactNode,
        loading?: boolean
    }
> = (
    {
        openDialog,
        handleClose,
        handleAction,
        title,
        disagreeText,
        agreeText,
        confirmationText,
        loading = false
    }
) => {
        return (
            <ActionDialog
                loading={loading}
                openDialog={openDialog}
                handleClose={handleClose}
                handleAction={handleAction}
                title={title}
                agreeText={agreeText}
                disagreeText={disagreeText}
                confirmationText={confirmationText}
            />
        );
    };

export default DiscardConfirmationActionDialog;
