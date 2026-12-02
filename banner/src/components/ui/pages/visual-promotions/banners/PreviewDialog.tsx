import React, { useState } from 'react';
import Button from '@/components/ui/common/elements/input/Button/Index';
import ButtonGroup from '@/components/ui/common/elements/input/ButtonGroup';
import { setCurrentBanner } from '@/store/banners/slice';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import { setFormAction } from '@/store/banners/action';
import useOpenBanner from '@/components/ui/pages/visual-promotions/banners/useOpenBanner';
import ContentPreview from '@/components/ui/pages/visual-promotions/banners/ContentPreview';
import { formatSchedule, getBannerStatus, withName } from '@/components/ui/pages/visual-promotions/banners/helpers';
import { PreviewCaption, PreviewDialogBody, PreviewHead, PreviewMeta } from '@/components/ui/pages/visual-promotions/banners/styles/BannerForm.style';
import { PlacementChip, StatusChip } from '@/components/ui/pages/visual-promotions/banners/styles/BannersList.style';
import { DialogPreview } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/banner/styles/ToolbarContent.style';

type Device = 'desktop' | 'mobile';

// The row menu's Preview: the campaign editor's banner preview dialog, with a desktop/mobile switch and
// where the banner fits, its status and schedule.
const PreviewDialog: React.FC<{}> = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const t = translations.banners!;
    const { currentBanner, formState } = useAppSelector((state: RootState) => state.bannersState);
    const [device, setDevice] = useState<Device>('desktop');
    const openBanner = useOpenBanner();

    const close = () => appDispatch(setFormAction({ type: 'CLOSE_PREVIEW' }));

    const openEdit = () => {
        if (!currentBanner) return;
        close();
        openBanner(currentBanner, 'edit');
    };

    const status = currentBanner ? getBannerStatus(currentBanner) : null;

    return (
        <DialogPreview
            open={formState.openPreview}
            // Names are typed by merchants and the dialog title is parsed as HTML: withName escapes it.
            title={currentBanner ? withName(t.previewDialogTitle, currentBanner.name) : ''}
            onClose={close}
            TransitionProps={{
                onExited: () => {
                    setDevice('desktop');
                    appDispatch(setCurrentBanner(null));
                }
            }}
            action={
                <>
                    <Button variant='outlined' onClick={close} data-automationtestid='preview-closebutton'>
                        {t.previewCloseLabel}
                    </Button>
                    <Button variant='contained' onClick={openEdit} data-automationtestid='preview-editbutton'>
                        {t.menuActionEditLabel}
                    </Button>
                </>
            }
        >
            {currentBanner && status && (
                <PreviewDialogBody>
                    <PreviewHead>
                        <span />
                        <ButtonGroup size='small' aria-label={t.formPreviewTitle}>
                            {(['desktop', 'mobile'] as Array<Device>).map((option) => (
                                <Button
                                    key={option}
                                    variant={device === option ? 'contained' : 'outlined'}
                                    onClick={() => setDevice(option)}
                                    aria-pressed={device === option}
                                    data-automationtestid={`preview-${option}-button`}
                                >
                                    {option === 'desktop' ? t.formPreviewDesktop : t.formPreviewMobile}
                                </Button>
                            ))}
                        </ButtonGroup>
                    </PreviewHead>
                    <ContentPreview
                        large
                        device={device}
                        content={device === 'mobile' && currentBanner.mobile ? currentBanner.mobile : currentBanner.desktop}
                    />
                    {device === 'mobile' && !currentBanner.mobile && (
                        <PreviewCaption>{t.formPreviewSameAsDesktop}</PreviewCaption>
                    )}
                    <PreviewMeta>
                        <span>{t.previewFitsLabel}</span>
                        {currentBanner.placements.map((placement) => (
                            <PlacementChip key={placement} label={t[`placement-${placement}`]} />
                        ))}
                        <span>·</span>
                        <StatusChip size='small' status={status} label={t[`status-${status}`]} />
                        <span>·</span>
                        <span>{formatSchedule(currentBanner, translations)}</span>
                    </PreviewMeta>
                </PreviewDialogBody>
            )}
        </DialogPreview>
    );
};

export default PreviewDialog;
