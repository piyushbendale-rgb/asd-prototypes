import React from 'react';
import { useTranslation } from '@/store';
import { Banner } from '@/models/Banner';
import Icons from '@/components/ui/common/elements/Icons';
import IFrameHTMLParser from '@/components/ui/common/iframe-html-parser/Index';
import { Media, MediaEmpty, MobileInset } from '@/components/ui/pages/visual-promotions/banners/list-variants/styles/ListVariants.style';

// A large look at the banner for the Gallery: the image, the HTML itself (not clickable), or a tile for video.
// When the banner has its own mobile version, a phone-shaped inset shows it in the corner (unless showMobile is off).
const BannerMedia: React.FC<{ banner: Banner; showMobile?: boolean }> = ({ banner, showMobile = true }) => {
    const { translations } = useTranslation();
    const t = translations.banners!;
    const { desktop, mobile } = banner;

    let body: React.ReactNode = <MediaEmpty><Icons.CodeOutlined />{t.listNoThumbnail}</MediaEmpty>;
    if (desktop.type === 'image' && desktop.src) {
        // eslint-disable-next-line @next/next/no-img-element
        body = <img src={desktop.src} alt='' loading='lazy' />;
    } else if (desktop.type === 'html' && desktop.html.trim()) {
        body = <IFrameHTMLParser html={desktop.html} style={{ padding: '4px' }} title={banner.name} />;
    } else if (desktop.type === 'video' && desktop.src) {
        body = <MediaEmpty><Icons.PlayCircleOutlineOutlined />{desktop.title}</MediaEmpty>;
    }

    return (
        <Media aria-hidden='true'>
            {body}
            {showMobile && mobile && (
                <MobileInset>
                    {mobile.type === 'image' && mobile.src
                        // eslint-disable-next-line @next/next/no-img-element
                        ? <img src={mobile.src} alt='' loading='lazy' />
                        : <Icons.SmartphoneOutlined />}
                </MobileInset>
            )}
        </Media>
    );
};

export default BannerMedia;
