import React from 'react';
import theme from '@/components/theme';
import Typography from '@/components/ui/common/elements/layout/Typography';
import MuiActionDialog from '@/components/ui/common/action-dialog/styles/Index.style';

const ActionDialog: React.FC<
    {
        openDialog: boolean;
        handleClose: () => void;
        handleAction: () => void;
        loading: boolean;
        title: string,
        disagreeText?: string,
        agreeText: string | React.ReactNode,
        confirmationText: string | React.ReactNode,
        disabled?: boolean,
        isAdmin?: boolean
    }
> = (
    {
        openDialog,
        handleClose,
        handleAction,
        loading,
        title,
        disagreeText,
        agreeText,
        confirmationText,
        disabled,
        isAdmin
    }
) => {
        return (
            <React.Fragment>
                <MuiActionDialog
                    isAdmin={isAdmin}
                    title={title}
                    open={openDialog}
                    onClose={handleClose}
                    onAgree={handleAction}
                    onDisagree={handleClose}
                    loading={loading}
                    disagreeText={disagreeText}
                    agreeText={agreeText}
                    aria-labelledby="alert-dialog-title"
                    aria-describedby="alert-dialog-description"
                    disabled={disabled}
                >
                    <Typography
                        sx={{
                            color: theme.palette.black.dark3,
                            fontSize: '14px',
                            fontWeight: '400',
                            'strong': { color: theme.palette.primary.main }
                        }}>
                        {confirmationText}
                    </Typography>
                </MuiActionDialog>
            </React.Fragment>
        );
    };

export default ActionDialog;
