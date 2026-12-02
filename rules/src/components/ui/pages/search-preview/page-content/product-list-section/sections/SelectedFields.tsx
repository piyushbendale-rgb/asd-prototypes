import React from 'react';
import { parseHtmlString } from '@/utils/html';
import { Product } from '@/models/PreviewProducts';
import { useAppSelector, useTranslation, RootState } from '@/store';
import { ProductSection } from '@/components/ui/common/preview-card/ProductSection';
import { ContentBox, ContentKey, ContentFields } from '@/components/ui/pages/search-preview/page-content/product-list-section/styles/Index.style';

const NLP: React.FC<
    {
        product: Product;
    }
> = (
    {
        product
    }
) => {

        const { translations } = useTranslation();
        const { selectedFields } = useAppSelector((state: RootState) => state.searchPreviewState);

        return (
            <>
                {Object.keys(selectedFields).length > 0 &&
                    <ProductSection
                        title={translations.searchPreview!.fieldsLabel}
                    >
                        {React.Children.toArray(
                            Object.entries(selectedFields).map(([field, value]) => (
                                <ContentBox sx={{ display: 'block' }}>
                                    <ContentKey>{value}:</ContentKey>
                                    <ContentFields>
                                        {
                                            Array.isArray(product[field])
                                                ? product[field].map((item) => <span>{parseHtmlString(item)}</span>)
                                                : parseHtmlString(product[field] || translations.searchPreview!.noValuesLabel)
                                        }
                                    </ContentFields>
                                </ContentBox>
                            )
                            )
                        )}
                    </ProductSection>
                }
            </>
        );
    };

export default NLP;
