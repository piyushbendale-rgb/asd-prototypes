import React from 'react';
import { useTranslation } from '@/store';
import Icons from '@/components/ui/common/elements/Icons';
import Typography from '@/components/ui/common/elements/layout/Typography';
import IconButton from '@/components/ui/common/elements/input/Button/IconButton';
import { BannerFormData } from '@/components/ui/pages/visual-promotions/banners/validation-schema';
import { Device } from '@/components/ui/pages/visual-promotions/banners/banner-page/types';
import SearchPagePreview from '@/components/ui/pages/visual-promotions/banners/banner-page/SearchPagePreview';
import { PreviewHead } from '@/components/ui/pages/visual-promotions/banners/styles/BannerForm.style';
import { DeviceToggle } from '@/components/ui/pages/visual-promotions/banners/banner-page/styles/BannerPage.style';

const DEVICES: Array<{ device: Device; icon: keyof typeof Icons }> = [
    { device: 'desktop', icon: 'DesktopWindowsOutlined' },
    { device: 'mobile', icon: 'SmartphoneOutlined' },
];

// Live preview, the grey right side of the page: a search page with the banner in its placement, on desktop or
// mobile (the icon switch). Mobile shows the mobile version when there is one.
const PreviewPanel: React.FC<
    {
        values: BannerFormData;
        device: Device;
        onDeviceChange: (_device: Device) => void;
    }
> = (
    {
        values,
        device,
        onDeviceChange
    }
) => {
    const { translations } = useTranslation();
    const t = translations.banners!;
    const content = device === 'mobile' && values.hasMobile ? values.mobile : values.desktop;
    const placement = values.placements[0] ?? null;
    // Only said when it isn't obvious: mobile is showing the desktop banner.

    return (
        <>
            <PreviewHead>
                <Typography>{t.formPreviewTitle}</Typography>
                <DeviceToggle role='group' aria-label={t.formPreviewTitle}>
                    {DEVICES.map(({ device: option, icon }) => {
                        const Icon = Icons[icon] as React.ElementType;
                        const label = option === 'desktop' ? t.formPreviewDesktop : t.formPreviewMobile;
                        return (
                            // The console's IconButton brings its own tooltip (and its own automation id).
                            <IconButton
                                key={option}
                                size='small'
                                tooltip={label}
                                aria-label={label}
                                aria-pressed={device === option}
                                className={device === option ? 'selected' : undefined}
                                onClick={() => onDeviceChange(option)}
                            >
                                <Icon />
                            </IconButton>
                        );
                    })}
                </DeviceToggle>
            </PreviewHead>
            <SearchPagePreview content={content} placement={placement} inlineSize={values.inlineSize} device={device} />
        </>
    );
};

export default PreviewPanel;
