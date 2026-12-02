import Box from '@/components/ui/common/elements/layout/Box';
import React, { ReactNode, useEffect, useState } from 'react';
import Button from '@/components/ui/common/elements/input/Button/Index';
import List from '@/components/ui/common/elements/data-display/List/Index';
import ListItem from '@/components/ui/common/elements/data-display/List/ListItem';
import ResponseDialogue from '@/components/ui/common/response-container/response-dialog';
import ListItemText from '@/components/ui/common/elements/data-display/List/ListItemText';
import { ErrorBox, Container, SeeMoreButton } from '@/components/ui/common/response-container/styles/Index.style';

const ResponseContainer: React.FC<
    {
        messages: Array<string> | ReactNode[],
        seeMoreButtonLabel: string,
        severity: 'success' | 'error' | 'info';
        responseDialogTitle: string,
        responseDialogDismissButtonLabel: string,
        multipleErrorMessageString: string,
        prefixErrorText: string,
        setIsMultiErrorsDialogOpen?: (_open: boolean) => void
    }
> = (
    {
        messages,
        seeMoreButtonLabel,
        severity,
        responseDialogTitle,
        responseDialogDismissButtonLabel,
        multipleErrorMessageString,
        prefixErrorText,
        setIsMultiErrorsDialogOpen
    }
) => {
        const [openDialog, setOpenDialog] = useState(false);
        useEffect(() => {
            if (setIsMultiErrorsDialogOpen) setIsMultiErrorsDialogOpen(openDialog);
        }, [openDialog, setIsMultiErrorsDialogOpen]);

        return (
            <Container>
                <ErrorBox>
                    <List sx={{ p: '0' }}>
                        {
                            messages && messages.length > 3
                                ? <ListItem
                                    key={0}
                                    sx={{ p: '0 12px 0 0' }}>
                                    <ListItemText
                                        primary={
                                            <>{severity === 'error' &&
                                                <span>{prefixErrorText + ': '}</span>}
                                                {multipleErrorMessageString}
                                            </>}
                                    />
                                </ListItem>
                                : messages && messages.map((message, index) => {
                                    return (
                                        <ListItem
                                            key={index}
                                            sx={{ p: '0 12px 0 0' }}>
                                            <ListItemText
                                                primary={
                                                    <>{severity === 'error' &&
                                                        <span>{prefixErrorText + ': '}</span>}
                                                        {message}
                                                    </>
                                                }
                                            />
                                        </ListItem>
                                    );
                                })
                        }
                    </List>
                </ErrorBox>
                {
                    severity === 'error' && <Box>
                        <SeeMoreButton
                            variant="outlined"
                            size="small"
                            onClick={() => setOpenDialog(true)}
                            data-automationtestid='seemore-button'
                        >
                            {seeMoreButtonLabel}
                        </SeeMoreButton>
                    </Box>
                }
                <ResponseDialogue
                    open={openDialog}
                    title={responseDialogTitle}
                    onClose={() => setOpenDialog(false)}
                    messages={messages}
                    prefixErrorText={prefixErrorText}
                    action={<Button
                        variant="outlined"
                        onClick={() => setOpenDialog(false)}
                        data-automationtestid='dicard-button'
                    >
                        {responseDialogDismissButtonLabel}
                    </Button>}
                />
            </Container>
        );
    };

export default ResponseContainer;
