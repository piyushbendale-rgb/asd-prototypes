import React from 'react';
import { useTranslation } from '@/store';
import { Product } from '@/models/PreviewProducts';
import { ProductSection } from '@/components/ui/common/preview-card/ProductSection';
import { ContentBox, ContentKey } from '@/components/ui/pages/search-preview/page-content/product-list-section/styles/Index.style';

const Intellisuggest: React.FC<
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
                {product.explain?.intellisuggest &&
                    <ProductSection
                        title={translations.searchPreview!.intellisuggestLabel}
                    >
                        <ContentBox>
                            <ContentKey>
                                {`# ${product.explain.intellisuggest.position}`}
                            </ContentKey>
                        </ContentBox>
                    </ProductSection>
                }
            </>
        );
    };

export default Intellisuggest;
