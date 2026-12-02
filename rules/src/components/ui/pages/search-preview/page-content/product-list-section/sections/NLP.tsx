import React from 'react';
import { Product } from '@/models/PreviewProducts';
import Icons from '@/components/ui/common/elements/Icons';
import { useAppSelector, useTranslation, RootState } from '@/store';
import { ProductSection } from '@/components/ui/common/preview-card/ProductSection';
import { ContentBox, ContentKey } from '@/components/ui/pages/search-preview/page-content/product-list-section/styles/Index.style';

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
        const { previewProducts: { debug } } = useAppSelector((state: RootState) => state.searchPreviewState);

        const productWithNLPCount = debug?.explain?.results?.filter(r => {
            let flag = false;
            r.match?.fields?.forEach((fieldObj: { field: string }) => {
                if (fieldObj.field === 'description_summary') flag = true;
            });
            return flag;
        }).length;

        return (
            <>
                {productWithNLPCount > 0 &&
                    <ProductSection
                        title={translations.searchPreview!.nlpLogicLabel}
                    >
                        <ContentBox>
                            {product.explain?.match?.fields.find((fieldObj: { field: string }) => fieldObj.field === 'description_summary') ?
                                <Icons.CheckCircleOutline fontSize='small' /> : <Icons.RemoveCircleOutline fontSize='small' />
                            }
                            <ContentKey>{translations.searchPreview!.nlpLogicText}</ContentKey>
                        </ContentBox>
                    </ProductSection>
                }
            </>
        );
    };

export default NLP;
