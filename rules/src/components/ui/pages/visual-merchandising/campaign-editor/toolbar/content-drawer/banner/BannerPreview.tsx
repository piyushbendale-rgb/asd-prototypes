import React from 'react';
import { useTranslation } from '@/store';
import { Campaign } from '@/models/Campaign';
import { getVideoEmbedLink } from '@/utils/generic';
import IFrameHTMLParser from '@/components/ui/common/iframe-html-parser/Index';
import { Container, PreviewBox, Title, YoutubeIFrame, ImgBox } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/banner/styles/BannerPreview.style';

const BannerPreview: React.FC<
    {
        values: Campaign['contents'][0]
    }
> = (
    {
        values
    }
) => {
        const { translations } = useTranslation();
        // TODO: Use same preview component
        let previewContent;

        if (values.type === 'video' && values.src !== '') {
            previewContent = (
                <YoutubeIFrame
                    component="iframe"
                    src={getVideoEmbedLink(values.src)}
                    title={values?.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    width={'100%'}
                    height={'100%'}
                />
            );
        } else if (values.type === 'image' && values.src !== '') {
            previewContent = (
                <ImgBox
                    src={values?.src}
                    alt={values?.alt} />
            );
        } else if (values.type === 'html' && values.html !== '') {
            previewContent = (
                <IFrameHTMLParser
                    html={values.html || ''}
                    style={{
                        padding: '8px'
                    }}
                    title='Banner Preview'
                />
            );
        } else {
            previewContent = translations.campaignEditor!.bannerPlacementNothingToPreviewLabel;
        }

        return (
            <Container>
                <Title>{translations.campaignEditor!.bannerPlacementBannerPreviewTitle}</Title>
                <PreviewBox>{previewContent}</PreviewBox>
            </Container>
        );
    };

export default BannerPreview;
