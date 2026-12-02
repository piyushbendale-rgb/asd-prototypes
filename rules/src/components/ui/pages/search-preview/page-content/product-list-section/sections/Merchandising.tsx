import React from 'react';
import { Product } from '@/models/PreviewProducts';
import Link from '@/components/ui/common/link/Index';
import { useAppSelector, useTranslation, RootState } from '@/store';
import { ProductSection } from '@/components/ui/common/preview-card/ProductSection';
import { ContentBox, ContentKey } from '@/components/ui/pages/search-preview/page-content/product-list-section/styles/Index.style';

const Merchandising: React.FC<
    {
        product: Product;
    }
> = (
    {
        product
    }
) => {

        const { translations } = useTranslation();
        const { previewProducts: { merchandising } } = useAppSelector((state: RootState) => state.searchPreviewState);

        const getRedirectionCampaignId = (campaignId: string) => {
            const experiment = merchandising?.experiments?.find(e => e.campaignId === campaignId);
            if (experiment)
                return `${experiment.parentCampaignId}?variationId=${experiment.variationId}`;
            return campaignId;
        };

        return (
            <>
                {merchandising?.triggeredCampaigns?.length > 0 &&
                    merchandising?.elevated?.includes(product?.groupId) &&
                    <ProductSection
                        title={translations.searchPreview!.promotedLabel}
                    >
                        <ContentBox>
                            <ContentKey>
                                # {merchandising?.triggeredCampaigns?.[0]?.title ?? ''}
                            </ContentKey>
                            <Link
                                target='_blank'
                                href={`/visual-merchandising/campaigns?edit=${getRedirectionCampaignId(merchandising?.triggeredCampaigns?.[0]?.id ?? '')}`}
                                showIcon={true}
                            />
                        </ContentBox>
                    </ProductSection>
                }
            </>
        );
    };

export default Merchandising;
