import React, { useState } from 'react';
import { useTranslation } from '@/store';
import Box from '@/components/ui/common/elements/layout/Box';
import Button from '@/components/ui/common/elements/input/Button/Index';
import IFrameHTMLParser from '@/components/ui/common/iframe-html-parser/Index';
import { Overlay, Dialog, Banner, Container, CommonContainer, InlineBanner } from '@/components/ui/pages/search-preview/page-content/product-list-section/styles/Banners.style';

const Banners: React.FC<
    {
        content: Array<string>;
        type: string;
        isAdvanced?: boolean;
    }
> = (
    {
        content,
        type,
        isAdvanced
    }
) => {

        const { translations } = useTranslation();
        const [dialogState, setDialogState] = useState<{ open: boolean; content: string }>({
            open: false,
            content: ''
        });

        return (
            <>
                <Dialog
                    open={dialogState.open && dialogState.content !== ''}
                    onClose={() => { setDialogState({ ...dialogState, open: false }); }}
                    title={translations.searchPreview!['modelTitleBannerType-' + type]}
                    aria-hidden="false"
                >
                    {/* TODO: In the future, we need to check and show the 'Banner size: 750 X 400' like this in the bottom of the dialog */}
                    <IFrameHTMLParser html={dialogState.content} />
                </Dialog>
                {content.length > 0 && (() => {
                    switch (type) {
                        case 'header':
                        case 'banner':
                        case 'footer':
                            return (
                                <CommonContainer>
                                    {React.Children.toArray(
                                        content.map((htmlStr) => (
                                            <Box sx={{ cursor: 'pointer' }}>
                                                <IFrameHTMLParser html={htmlStr} />
                                                <Overlay
                                                    data-name="overlay-banner"
                                                    onClick={() => { setDialogState({ open: true, content: htmlStr }); }}
                                                >
                                                    <Button
                                                        size='small'
                                                        variant='contained'
                                                        onClick={() => { setDialogState({ open: true, content: htmlStr }); }}
                                                    >
                                                        {translations.searchPreview!.previewBannerTextLabel}
                                                    </Button>
                                                </Overlay>
                                            </Box>
                                        ))
                                    )}
                                </CommonContainer>
                            );
                        case 'inline':
                            return (
                                <>
                                    {React.Children.toArray(
                                        content.map((htmlStr) => (
                                            <InlineBanner
                                                isAdvanced={isAdvanced ?? false}
                                            >
                                                <IFrameHTMLParser html={htmlStr} />
                                                <Overlay
                                                    data-name="overlay-banner"
                                                    onClick={() => { setDialogState({ open: true, content: htmlStr }); }}
                                                >
                                                    <Button
                                                        size='small'
                                                        variant='contained'
                                                        onClick={() => { setDialogState({ open: true, content: htmlStr }); }}
                                                    >
                                                        {translations.searchPreview!.previewBannerTextLabel}
                                                    </Button>
                                                </Overlay>
                                            </InlineBanner>
                                        ))
                                    )}
                                </>
                            );
                        case 'left':
                            return (
                                <Container>
                                    {React.Children.toArray(
                                        content.map((htmlStr) => (
                                            <Banner>
                                                <IFrameHTMLParser html={htmlStr} />
                                                <Overlay
                                                    data-name="overlay-banner"
                                                    onClick={() => { setDialogState({ open: true, content: htmlStr }); }}
                                                >
                                                    <Button
                                                        size='small'
                                                        variant='contained'
                                                        onClick={() => { setDialogState({ open: true, content: htmlStr }); }}
                                                    >
                                                        {translations.searchPreview!.previewBannerTextLabel}
                                                    </Button>
                                                </Overlay>
                                            </Banner>
                                        ))
                                    )}
                                </Container>
                            );
                        default:
                            return null;
                    }
                })()}
            </>
        );
    };

export default Banners;
