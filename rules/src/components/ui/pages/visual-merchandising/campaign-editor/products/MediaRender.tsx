import React, { useState } from 'react';
import { Campaign } from '@/models/Campaign';
import { getVideoEmbedLink } from '@/utils/generic';
import { setActiveSection } from '@/store/campaign-editor/slice';
import Button from '@/components/ui/common/elements/input/Button/Index';
import { setBannerFormStateAction } from '@/store/campaign-editor/action';
import IFrameHTMLParser from '@/components/ui/common/iframe-html-parser/Index';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import { CampaignEditorSettingsTypes } from '@/enums/campaign-editor-navigation-types';
import { setDraggableBannerPositionAction } from '@/store/campaign-editor/enhance-pin-product-action';
import DeleteBannerDialog from '@/components/ui/pages/visual-merchandising/campaign-editor/products/DeleteBannerDialog';
import { VideoIFrame, BannerLabel, HoverOverlay, IFrameContainer, ImageBox, Overlay, Container } from '@/components/ui/pages/visual-merchandising/campaign-editor/products/styles/MediaRender.style';

const MediaRender: React.FC<
    {
        index: number;
        banner: Campaign['contents'][0];
        isPinningEnabled?: boolean;
        position?: number;
    }
> = (
    {
        index,
        banner,
        isPinningEnabled,
        position = 0
    }
) => {

        const {
            childCampaignEditorFormState,
            currentCampaignIndex,
            experimentLiveState,
            parentCampaignEditorState,
            slotSelectionState: { mode }
        } = useAppSelector((state: RootState) => state.campaignEditorState);
        const currentCampaign = experimentLiveState !== 'EMPTY' ? childCampaignEditorFormState[currentCampaignIndex] : parentCampaignEditorState;
        const { translations } = useTranslation();
        const appDispatch = useAppDispatch();
        const [openDialog, setOpenDialog] = useState(false);
        const moveBannerToCursor = (banner: Campaign['contents'][0]) => appDispatch(setDraggableBannerPositionAction(banner, currentCampaign.cursor));

        const renderMedia = () => {
            switch (banner.type) {
                case 'video':
                    return (
                        <>
                            {
                                banner.src
                                    ? <IFrameContainer height={banner.height}>
                                        <VideoIFrame
                                            component="iframe"
                                            src={getVideoEmbedLink(banner.src)}
                                            title={banner?.title}
                                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                            allowFullScreen
                                            width={'100%'}
                                            height={'100%'}
                                            style={(mode === 'create' || mode === 'edit')
                                                ? { pointerEvents: 'none' }
                                                : undefined}
                                        />
                                    </IFrameContainer>
                                    : null
                            }
                        </>
                    );

                case 'image':
                    return (
                        <>
                            {
                                banner.src
                                    ? <ImageBox
                                        src={banner?.src}
                                        alt={'Media content'} />
                                    : null
                            }
                        </>
                    );

                case 'html':
                    return <>
                        {
                            banner.html
                                ?
                                <IFrameHTMLParser
                                    html={banner.html || ''}
                                    style={{
                                        ...(mode === 'create' || mode === 'edit'
                                            ? { pointerEvents: 'none' }
                                            : {}),
                                    }}
                                    title='Banner Preview'
                                />
                                : null
                        }
                    </>;
                default:
                    return null;
            }
        };

        const openBanner = () => {
            appDispatch(setActiveSection(CampaignEditorSettingsTypes.BANNERS));
            appDispatch(setBannerFormStateAction({
                type: 'OPEN_BANNER_EDIT_FORM',
                payload: {
                    id: index,
                    index: banner.index ?? 0,
                    ...banner
                }
            }));
        };

        return (
            <Container
                isPinningEnabled={isPinningEnabled}
                isLeftbanner={banner.placement === 'left'}
                isInline={banner.placement === 'inline'}
            >
                {
                    banner.placement === 'inline'
                    && <BannerLabel>{position + 1}</BannerLabel>
                }
                <HoverOverlay isInline={banner.placement === 'inline'}>
                    {renderMedia()}
                    {
                        (['UNSAVED', 'EMPTY'].includes(experimentLiveState))
                        && mode === null
                        && <Overlay data-name="overlay-banner">
                            <Button
                                variant='contained'
                                size="small"
                                onMouseDown={() => openBanner()}
                            >
                                {translations.campaignEditor!.inlineBannerHoverEditButtonLabel}
                            </Button>
                            {
                                isPinningEnabled && banner.placement === 'inline' &&
                                <Button
                                    variant='contained'
                                    size="small"
                                    onMouseDown={() => moveBannerToCursor(banner)}
                                >
                                    {translations.campaignEditor!.inlineBannerHoverMoveToCursorButtonLabel}
                                </Button>
                            }
                            <Button
                                variant='contained'
                                size="small"
                                onClick={() => setOpenDialog(true)}
                            >
                                {translations.campaignEditor!.inlineBannerHoverRemoveButtonLabel}
                            </Button>
                            <DeleteBannerDialog
                                openDialog={openDialog}
                                setOpenDialog={setOpenDialog}
                                index={index}
                            />
                        </Overlay>
                    }
                </HoverOverlay>
            </Container >
        );
    };

export default MediaRender;
