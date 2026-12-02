import React from 'react';
import { useTranslation } from '@/store';
import { BannerContent } from '@/models/Banner';
import Icons from '@/components/ui/common/elements/Icons';
import IFrameHTMLParser from '@/components/ui/common/iframe-html-parser/Index';
import { PreviewFrame, VideoTile } from '@/components/ui/pages/visual-promotions/banners/styles/BannerForm.style';

// What one banner looks like, used by the form and the Preview dialog. Image and HTML render as in the
// campaign editor's BannerPreview.
// PROTOTYPE: a video shows a placeholder tile instead of the YouTube/Vimeo player (the fixture videos are
// made up, and the prototype doesn't call third-party sites). The console would use getVideoEmbedLink here.
const ContentPreview: React.FC<
    {
        content: BannerContent;
        device: 'desktop' | 'mobile';
        large?: boolean;
        editor?: boolean;
        // Fill the parent (the editor's search page preview) instead of a fixed frame.
        fill?: boolean;
    }
> = (
    {
        content,
        device,
        large,
        editor,
        fill
    }
) => {
        const { translations } = useTranslation();

        let preview: React.ReactNode = translations.campaignEditor!.bannerPlacementNothingToPreviewLabel;
        if (content.type === 'image' && content.src.trim()) {
            // eslint-disable-next-line @next/next/no-img-element
            preview = <img src={content.src} alt={content.alt} title={content.title} />;
        } else if (content.type === 'html' && content.html.trim()) {
            preview = (
                <IFrameHTMLParser
                    html={content.html}
                    style={{ padding: '8px' }}
                    title='Banner Preview'
                />
            );
        } else if (content.type === 'video' && content.src.trim()) {
            preview = (
                <VideoTile>
                    <Icons.PlayCircleOutlineOutlined />
                    <span>{content.title}</span>
                    <span>{translations.banners!.formPreviewVideoText}</span>
                </VideoTile>
            );
        }

        return (
            <PreviewFrame
                device={device}
                large={large}
                editor={editor}
                fill={fill}
                data-automationtestid={`banner-preview-${device}`}
            >
                {preview}
            </PreviewFrame>
        );
    };

export default ContentPreview;
