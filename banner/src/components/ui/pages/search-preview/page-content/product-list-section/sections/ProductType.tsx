import React from 'react';
import { useTranslation } from '@/store';
import { Product } from '@/models/PreviewProducts';
import { ProductSection } from '@/components/ui/common/preview-card/ProductSection';
import { ContentBox, ContentKey } from '@/components/ui/pages/search-preview/page-content/product-list-section/styles/Index.style';

const ProductType: React.FC<
    {
        product: Product;
    }
> = (
    {
        product
    }
) => {

        const { translations } = useTranslation();
        const hasProductNoun = (product?.explain?.enrichments?.nouns || []).length > 0;

        return (
            <ProductSection
                title={translations.searchPreview!.productTypeLabel}
                nounLabel={hasProductNoun ? translations.searchPreview!.productNounLabel: ''}
            >
                <ContentBox>
                    <ContentKey sx={{ minHeight: '20px' }}>
                        {
                            Object.keys(product?.explain?.awareness?.productType?.phrase ?? '').length > 0
                                ? product?.explain?.awareness?.productType?.phrase
                                : ''
                        }

                        {
                            hasProductNoun
                            && (' / ' + (product?.explain?.enrichments?.nouns?.join(', ') || ''))
                        }
                    </ContentKey>
                </ContentBox>
            </ProductSection>
        );
    };

export default ProductType;
