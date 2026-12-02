import React from 'react';
import { getVideoEmbedLink } from '@/utils/generic';
import { bannerDialogState } from '@/store/campaign-editor/slice';
import IFrameHTMLParser from '@/components/ui/common/iframe-html-parser/Index';
import { Container, YoutubeIFrame, ImgBox } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/banner/styles/Preview.style';

const Preview: React.FC<
    {
        currentBanner: bannerDialogState['currentBanner']
    }
> = (
    {
        currentBanner
    }
) => {
        if (!currentBanner) return null;
        let previewContent;
        if (currentBanner.type === 'video') {
            previewContent = (
                <YoutubeIFrame
                    component="iframe"
                    src={getVideoEmbedLink(currentBanner.src)}
                    title={currentBanner?.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    width={'100%'}
                    height={'100%'}
                />
            );
        } else if (currentBanner.type === 'image') {
            previewContent = (
                <ImgBox
                    src={currentBanner.src}
                    alt={currentBanner?.alt || 'Image preview'} />
            );
        } else if (currentBanner.type === 'html') {
            previewContent = (
                <IFrameHTMLParser
                    html={currentBanner.html || ''}
                    style={{
                        padding: '8px'
                    }}
                    title='Banner Preview'
                />
            );
        }

        return (
            <Container>{previewContent}</Container>
        );
    };

export default Preview;
