import React from 'react';
import { Product } from '@/models/SearchProducts';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import Grid from '@/components/ui/common/elements/layout/Grid';
import { ProductCard } from '@/components/ui/common/product-card/Index';
import useSyncExternalWindowStore from '@/hooks/useSyncExternalWindowStore';
import { RootState, useAppSelector, useSelectedWebsite, useTranslation } from '@/store';
import { ApplicableProductBoosts } from '@/components/ui/pages/visual-merchandising/campaign-editor/products/ApplicableProductBoosts';
import { ProductLabel, ProductPinButton } from '@/components/ui/pages/visual-merchandising/campaign-editor/products/preview-list/styles/Index.style';

const ProductItem: React.FC<
    {
        position: number;
        product: Product;
    }
> = (
    {
        position,
        product,
    }
) => {

        const { translations, locale } = useTranslation();
        const { fieldSorts } = useAppSelector((state: RootState) => state.fieldSortsState);
        const {
            childCampaignEditorFormState,
            currentCampaignIndex,
            experimentLiveState,
            parentCampaignEditorState,
        } = useAppSelector((state: RootState) => state.campaignEditorState);

        const selectedWebsite = useSelectedWebsite();
        const previewProductList = useSyncExternalWindowStore('campaign-previewProductList');
        const addedProductsSet = new Set(previewProductList?.merchandising?.elevated ?? []);
        const { boosts, slots, slotPositionMap } = experimentLiveState !== 'EMPTY' ? childCampaignEditorFormState[currentCampaignIndex] : parentCampaignEditorState;
        const productImageUrl = product?.matchedImageUrl || product?.thumbnailImageUrl;

        return (
            <Grid
                item
                xs={'auto'}
                data-item-index={position}
                key={product.groupId}
                sx={{ display: 'flex', position: 'relative' }}
            >
                <ProductCard
                    title={product.name ?? ''}
                    media={{
                        title: product.name ?? '',
                        image: productImageUrl ?? ''
                    }}
                    isHybridSearch={!!product?.knnMatch}
                    productItems={[
                        {
                            label: translations.campaignEditor!.productSKU,
                            value: product.sku
                        },
                        ...(
                            product.price ? [
                                {
                                    label: translations.campaignEditor!.productPrice,
                                    value: product.price && Number(product.price).toLocaleString(locale, {
                                        style: 'currency',
                                        currency: selectedWebsite.currencyCode || 'USD'
                                    })
                                }
                            ] : []
                        )
                    ]}
                    action={
                        <Box>
                            {addedProductsSet.has(product.groupId) && (
                                <ProductPinButton
                                    variant='contained'
                                    size='small'
                                    disableRipple
                                    isPinned={true}
                                >
                                    <Icons.PushPin fontSize='small' />
                                </ProductPinButton>
                            )}
                            <ProductLabel>
                                {position + 1}
                            </ProductLabel>
                        </Box>
                    }
                >
                    <ApplicableProductBoosts
                        product={product}
                        isPinned={addedProductsSet.has(product.groupId)}
                        boosts={[
                            ...(
                                slotPositionMap?.[position] !== undefined
                                    ? slots?.[slotPositionMap[position]]?.boosts ?? []
                                    : boosts ?? []
                            ),
                            {
                                field: fieldSorts?.[0]?.fieldId,
                                direction: fieldSorts?.[0]?.direction,
                            },
                        ]}
                    />
                </ProductCard>
            </Grid>
        );
    };

export default ProductItem;
