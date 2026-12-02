import React from 'react';
import { parseHtmlString } from '@/utils/html';
import { DialogProps } from '@mui/material/Dialog';
import IconButton from '@/components/ui/common/elements/input/Button/IconButton';
import { DialogActions, DialogContent, Dialog as MuiDialog } from '@mui/material';
import { DialogTitleContainer, DialogTitle, TopRightActionsContainer } from '@/components/ui/common/elements/feedback/Dialog/styles/Index.style';

const Dialog: React.FC<
    DialogProps &
    {
        title?: React.ReactNode;
        titleContent?: React.ReactNode;
        children: React.ReactNode;
        action?: React.ReactNode;
        topRightActions?: React.ReactNode;
    }
> = (
    {
        title,
        titleContent,
        children,
        action,
        topRightActions,
        onClose,
        ...props
    }
) => {
        return (
            <MuiDialog {...props} onClose={onClose} data-automationtestid='dialog' closeAfterTransition={false}>
                {title && (
                    <DialogTitleContainer>
                        <DialogTitle
                            data-automationtestid='dialog-title'
                            titleContent={Boolean(titleContent)}
                        >
                            {titleContent}
                            {parseHtmlString(title)}
                        </DialogTitle>
                        <IconButton
                            data-automationtestid='close-iconButton'
                            icon='Close'
                            onClick={(event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => onClose?.(event, 'backdropClick')}
                        />
                        {topRightActions
                            && <TopRightActionsContainer>
                                {topRightActions}
                            </TopRightActionsContainer>
                        }
                    </DialogTitleContainer>
                )}
                <DialogContent>{children}</DialogContent>
                {action && <DialogActions>{action}</DialogActions>}
            </MuiDialog>
        );
    };


export default Dialog;
