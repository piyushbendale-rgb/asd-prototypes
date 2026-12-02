import React from 'react';
import { useTranslation } from '@/store';
import { Product } from '@/models/PreviewProducts';
import { ProductSection } from '@/components/ui/common/preview-card/ProductSection';
import { ContentBox, ContentKey } from '@/components/ui/pages/search-preview/page-content/product-list-section/styles/Index.style';

const Badges: React.FC<
    {
        product: Product;
    }
> = (
    {
        product
    }
) => {

        const { translations } = useTranslation();

        return (
            <>
                {product?.badges?.length > 0 &&
                    <ProductSection
                        title={translations.searchPreview!.badgeLabel}
                    >
                        <ContentBox>
                            <ContentKey>
                                {`${translations.searchPreview!.badgeValuesLabel} :
                                 ${product.badges.map((b: { tag: string, value: string }) => b.value).join(', ')}`}
                            </ContentKey>
                        </ContentBox>
                    </ProductSection>
                }
            </>
        );
    };

export default Badges;
