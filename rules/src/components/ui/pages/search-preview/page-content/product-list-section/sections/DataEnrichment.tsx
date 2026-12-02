import React from 'react';
import { useTranslation } from '@/store';
import { Product } from '@/models/PreviewProducts';
import Icons from '@/components/ui/common/elements/Icons';
import { ProductSection } from '@/components/ui/common/preview-card/ProductSection';
import { ChipBox, ChipItem } from '@/components/ui/pages/search-preview/page-content/product-list-section/styles/DataEnrichment.style';

type EnrichmentType = 'colors' | 'synonyms';

const DataEnrichment: React.FC<
    {
        product: Product;
    }
> = (
    {
        product
    }
) => {
        const { translations } = useTranslation();

        const hasNLP = product.explain?.match?.fields?.find((fieldObj: { field: string }) => fieldObj.field === 'description_summary');

        const dataEnrichmentFields = (product?.explain?.match?.fields || [])
            .filter(f => f.field?.startsWith('enrichments.'))
            .map(f => f.field);

        const getEnrichmentIcon = (enrichmentType: EnrichmentType) => {
            switch (enrichmentType) {
                case 'colors':
                    return <Icons.ColorLensOutlinedIcon />;
                case 'synonyms':
                    return <Icons.SynonymsOutlinedIcon />;
                default:
                    return;
            }
        };

        return (
            <>
                {(dataEnrichmentFields.length > 0 || hasNLP) &&
                    <ProductSection
                        title={translations.searchPreview!.dataEnrichmentLabel}
                    >
                        <ChipBox>
                            {dataEnrichmentFields.map((name: string) => {
                                const enrichmentType = name.split('.')[1] as EnrichmentType;
                                return (
                                    <ChipItem
                                        key={`${name}-${enrichmentType}`}
                                        label={`${translations.searchPreview![`enrichments-${enrichmentType}`]}`}
                                        enrichmentType={enrichmentType}
                                        deleteIcon={getEnrichmentIcon(enrichmentType)}
                                        onDelete={() => { }}
                                    />
                                );
                            })}

                            {hasNLP && (
                                <ChipItem
                                    key='nlp-product-discovery'
                                    label={translations.searchPreview!.nlpLogicText}
                                    enrichmentType='nlp_product_discovery'
                                    deleteIcon={<Icons.NLPOutlinedIcon />}
                                    onDelete={() => { }}
                                />
                            )}
                        </ChipBox>
                    </ProductSection>
                }
            </>
        );
    };

export default DataEnrichment;
