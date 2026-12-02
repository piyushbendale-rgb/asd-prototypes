import React from 'react';
import Dialog, { DialogProps } from '@mui/material/Dialog';
import Button from '@/components/ui/common/elements/input/Button/Index';
import { DialogActions, DialogContent, DialogTitle, Box } from '@mui/material';
import CircularProgress from '@/components/ui/common/elements/feedback/Progress/CircularProgress';
import { ConfirmButton } from '@/components/ui/common/elements/feedback/Dialog/styles/AlertDialog.style';

export const AlertDialog: React.FC<
    DialogProps &
    {
        onDisagree: () => void;
        disagreeText?: string;
        onAgree: () => void;
        agreeText?: string | React.ReactNode;
        loading?: boolean;
        disabled?: boolean
    }
> = (
    {
        title,
        open,
        children,
        onAgree,
        agreeText = 'Submit',
        onDisagree,
        disagreeText = 'Cancel',
        loading = false,
        disabled = false,
        className
    }
) => {
        return (
            <Dialog
                open={open}
                className={className}
                onClose={onDisagree}
                data-automationtestid='alert-dialog'
                closeAfterTransition={false}
            >
                <DialogTitle>{title}</DialogTitle>
                <DialogContent>{children}</DialogContent>
                <DialogActions>
                    <Button
                        variant="text"
                        onClick={onDisagree}
                        color={'secondary'}
                        data-automationtestid='alert-dialog-disagreeButton'
                    >
                        {disagreeText}
                    </Button>
                    <ConfirmButton
                        variant="contained"
                        onClick={onAgree}
                        color={'primary'}
                        {...(disabled ? { disabled: true } : loading ? { loading, disabled: true } : {})}
                        startIcon={
                            loading && (
                                <CircularProgress
                                    size={20}
                                    color="secondary"
                                />
                            )
                        }
                        autoFocus
                        data-automationtestid='alert-dialog-agreeButton'
                    >
                        <Box>{agreeText}</Box>
                    </ConfirmButton>
                </DialogActions>
            </Dialog>
        );
    };

export default AlertDialog;
