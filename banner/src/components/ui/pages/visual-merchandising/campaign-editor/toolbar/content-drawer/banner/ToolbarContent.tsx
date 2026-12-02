import theme from '@/components/theme';
import React, { useState } from 'react';
import { InputAdornment } from '@mui/material';
import Icons from '@/components/ui/common/elements/Icons';
import NoData from '@/components/ui/common/no-data-box/Index';
import { useStableUniqueKeys } from '@/hooks/useStableUniqueKeys';
import TextField from '@/components/ui/common/elements/input/TextField';
import { setBannerFormStateAction } from '@/store/campaign-editor/action';
import IconButton from '@/components/ui/common/elements/input/Button/IconButton';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import { CampaignEditorSettingsTypes } from '@/enums/campaign-editor-navigation-types';
import LockableWrapper from '@/components/ui/pages/visual-merchandising/campaign-editor/LockableWrapper';
import Preview from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/banner/Preview';
import DeleteBannerDialog from '@/components/ui/pages/visual-merchandising/campaign-editor/products/DeleteBannerDialog';
import BannerForm from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/banner/BannerForm';
import { AddButton, Dialog, DialogPreview, Section, SectionSubtitle, SectionTitle } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/banner/styles/ToolbarContent.style';

const ToolbarContent: React.FC<{}> = () => {
    const {
        childCampaignEditorFormState,
        bannerDialogState,
        currentCampaignIndex,
        uiLockState,
        parentCampaignEditorState,
        experimentLiveState,
        slotSelectionState: { mode }
    } = useAppSelector((state: RootState) => state.campaignEditorState);
    const { translations } = useTranslation();
    const appDispatch = useAppDispatch();
    const [openDialog, setOpenDialog] = useState(false);
    const currentCampaign = experimentLiveState !== 'EMPTY' ? childCampaignEditorFormState[currentCampaignIndex] : parentCampaignEditorState;
    // Here reference is changing on remove so keys might not be stable but still usable
    const bannerKeys = useStableUniqueKeys(currentCampaign?.contents);
    const [selectedBannerIndex, setSelectedBannerIndex] = useState<number>(0);

    return (
        <LockableWrapper isLocked={uiLockState[CampaignEditorSettingsTypes.BANNERS]}>
            <Section>
                <SectionTitle>{translations.campaignEditor!.bannerTitleLabel}</SectionTitle>
                <SectionSubtitle>{translations.campaignEditor!.bannerPositionLabel}</SectionSubtitle>
                {
                    currentCampaign?.contents.length > 0
                        ? (
                            currentCampaign?.contents.map(({ id, placement, index, ...banner }) => {
                                return (
                                    <TextField
                                        key={id ?? bannerKeys[index ?? 0]}
                                        variant="outlined"
                                        size="small"
                                        inputProps={{ readOnly: true }}
                                        value={`${translations.campaignEditor!['banner-' + placement]} ${placement === 'inline'
                                            ? translations.campaignEditor!.bannerPosition.replace('__position__', banner.config.inlineIndex + 1)
                                            : ''}`}
                                        InputProps={{
                                            endAdornment: (
                                                <InputAdornment position="end">
                                                    <IconButton
                                                        icon="VisibilityOutlined"
                                                        sx={{ '&&& svg': { mr: '0', fill: theme.palette.primary.main } }}
                                                        onClick={() => appDispatch(setBannerFormStateAction({
                                                            type: 'OPEN_BANNER_PREVIEW_FORM',
                                                            payload: { id, placement, index: index ?? 0, ...banner }
                                                        }))}
                                                    />
                                                    <IconButton
                                                        icon="EditOutlined"
                                                        disabled={mode === 'create' || mode === 'edit'}
                                                        sx={{ '&&& svg': { mr: '0', fill: theme.palette.primary.main } }}
                                                        onClick={() => appDispatch(setBannerFormStateAction({
                                                            type: 'OPEN_BANNER_EDIT_FORM',
                                                            payload: { id, placement, index: index ?? 0, ...banner }
                                                        }))}
                                                    />
                                                    <IconButton
                                                        icon="RemoveCircleOutline"
                                                        disabled={mode === 'create' || mode === 'edit'}
                                                        sx={{ '&&& svg': { mr: '0', fill: theme.palette.red.dark3 } }}
                                                        onClick={() => {
                                                            setSelectedBannerIndex(index ?? 0);
                                                            setOpenDialog(true);
                                                        }}
                                                    />
                                                </InputAdornment>
                                            ),
                                        }}
                                    />
                                );
                            }
                            )
                        ) : (
                            <NoData text={translations.campaignEditor!.bannerNoBannerPlaceholder} />
                        )
                }
                <DeleteBannerDialog
                    openDialog={openDialog}
                    setOpenDialog={setOpenDialog}
                    index={selectedBannerIndex}
                />

                <DialogPreview
                    open={bannerDialogState.previewOpenDialog}
                    title={translations.campaignEditor!['bannerPreviewDialogTitle-' + bannerDialogState.currentBanner?.placement]}
                    onClose={() => appDispatch(setBannerFormStateAction({ type: 'CLOSE_BANNER_FORM' }))}
                >
                    <Preview currentBanner={bannerDialogState.currentBanner} />
                </DialogPreview>

                <Dialog
                    open={bannerDialogState.openDialog}
                    title={bannerDialogState.formType === 'create'
                        ? translations.campaignEditor!.bannerFormAddBannerTitle
                        : translations.campaignEditor!.bannerFormEditBannerTitle}
                    onClose={() => appDispatch(setBannerFormStateAction({ type: 'CLOSE_BANNER_FORM' }))}
                >
                    <BannerForm currentBanner={bannerDialogState.currentBanner} />
                </Dialog>

                <AddButton
                    startIcon={<Icons.Add />}
                    size="small"
                    variant="outlined"
                    disabled={mode === 'create' || mode === 'edit'}
                    onClick={() => appDispatch(setBannerFormStateAction({ type: 'OPEN_BANNER_CREATE_FORM' }))}
                >
                    {translations.campaignEditor!.bannerAddNewFormButtonLabel}
                </AddButton>
            </Section>
        </LockableWrapper>
    );
};

export default ToolbarContent;
