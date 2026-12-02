import React from 'react';
import ComingSoon from '@/components/ui/common/coming-soon/Index';
import Button from '@/components/ui/common/elements/input/Button/Index';
import { Dialog, DialogTitle, DialogActions } from '@/components/ui/common/coming-soon/styles/Dialog.style';

const ComingSoonDialog: React.FC<
    {
        open: boolean;
        title: string,
        subtitle: string,
        onClose: () => void;
        dialogTitle?: string;
        closeButtonText?: string;
    }
> = (
    {
        open,
        title,
        onClose,
        subtitle,
        dialogTitle,
        closeButtonText,
    }
) => {
        return (
            <Dialog open={open} onClose={onClose}>
                {dialogTitle && <DialogTitle>{dialogTitle}</DialogTitle>}
                <ComingSoon title={title} subtitle={subtitle} />
                {closeButtonText && <DialogActions>
                    <Button onClick={onClose} variant="contained">
                        {closeButtonText}
                    </Button>
                </DialogActions>}
            </Dialog>
        );
    };

export default ComingSoonDialog;
