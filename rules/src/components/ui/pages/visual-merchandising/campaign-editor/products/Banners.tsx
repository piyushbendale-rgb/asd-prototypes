import { useTranslation } from '@/store';
import { Campaign } from '@/models/Campaign';
import Box from '@/components/ui/common/elements/layout/Box';
import MediaRender from '@/components/ui/pages/visual-merchandising/campaign-editor/products/MediaRender';
import { FooterTitle, Container } from '@/components/ui/pages/visual-merchandising/campaign-editor/products/styles/Banners.style';

const Banners: React.FC<
    {
        bannerType: string,
        banner: Campaign['contents']
    }
> = (
    {
        bannerType,
        banner
    }
) => {
        const { translations } = useTranslation();

        return (
            <Container key={`${bannerType}-${banner.length}`}>
                {
                    banner.map((content, index) => {
                        return (
                            <>
                                {bannerType === 'footer'
                                    && <FooterTitle>
                                        {translations.campaignEditor!.bannerFooterInfoText}
                                    </FooterTitle>
                                }
                                <Box key={index}>
                                    <MediaRender
                                        index={content.index ?? 0}
                                        banner={content}
                                    />
                                </Box>
                            </>
                        );
                    })
                }
            </Container>
        );
    };

export default Banners;
