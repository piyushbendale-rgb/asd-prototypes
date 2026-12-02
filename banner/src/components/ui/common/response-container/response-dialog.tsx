import theme from '@/components/theme';
import React, { ReactNode } from 'react';
import List from '@/components/ui/common/elements/data-display/List/Index';
import ListItem from '@/components/ui/common/elements/data-display/List/ListItem';
import ListItemText from '@/components/ui/common/elements/data-display/List/ListItemText';
import { Dialog, ErrorBox } from '@/components/ui/common/response-container/styles/Index.style';

const ResponseDialogue: React.FC<
    {
        open: boolean,
        title: string,
        onClose: () => void,
        messages: Array<string> | ReactNode[],
        prefixErrorText: string,
        action: ReactNode
    }
> = (
    {
        open,
        title,
        onClose,
        messages,
        prefixErrorText,
        action
    }
) => {
        return (
            <Dialog
                open={open}
                title={title}
                onClose={onClose}
                action={action}
            >
                <ErrorBox>
                    <List sx={{ p: '0', lineBreak: 'anywhere' }} data-automationtestid='error-list'>
                        {messages.map((message, index) => {
                            return (
                                <ListItem sx={{ p: '12px 32px', background: theme.palette.orange.light5 }} key={index}>
                                    <ListItemText primary={<><span>{prefixErrorText + ': '}</span>{message}</>} />
                                </ListItem>
                            );
                        })}
                    </List>
                </ErrorBox>
            </Dialog>
        );
    };

export default ResponseDialogue;
