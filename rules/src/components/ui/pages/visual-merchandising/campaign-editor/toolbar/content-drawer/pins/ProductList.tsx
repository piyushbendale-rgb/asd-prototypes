import * as React from 'react';
import { Product } from '@/models/SearchProducts';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import Grid from '@/components/ui/common/elements/layout/Grid';
import { ProductCard } from '@/components/ui/common/product-card/Index';
import { useTranslation, useSelectedWebsite, useAppSelector, RootState } from '@/store';
import { ProductLabel, ProductPinButton, Container } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/pins/styles/ProductList.style';

type ProductWithPosition = Product & { position: number };

const ProductList: React.FC<
    {
        products: ProductWithPosition[];
        onItemSelect: (_item: Product) => void;
    }
> = (
    {
        products,
        onItemSelect,
    }
) => {
        const { translations, locale } = useTranslation();
        const selectedWebsite = useSelectedWebsite();
        const { unpinningRulesProducts } = useAppSelector((state: RootState) => state.campaignSearchProductsState);
        const { childCampaignEditorFormState, currentCampaignIndex, experimentLiveState, parentCampaignEditorState } = useAppSelector((state: RootState) => state.campaignEditorState);
        const { addedProductIdsToSlotIndexMap } = experimentLiveState !== 'EMPTY' ? childCampaignEditorFormState[currentCampaignIndex] : parentCampaignEditorState;


        return (

            <Grid container mt={1}>
                {
                    React.Children.toArray(products?.map((product, _index) => {
                        const hasUnpinningRuleApplied = product?.groupId in addedProductIdsToSlotIndexMap && unpinningRulesProducts.includes(product.groupId);
                        return (
                            <Container hasUnpinningRuleApplied={hasUnpinningRuleApplied}>
                                <ProductCard
                                    isPinningEnabled={true}
                                    hasUnpinningRuleApplied={hasUnpinningRuleApplied}
                                    title={product.name}
                                    media={{
                                        title: product.name,
                                        image: product?.matchedImageUrl || product?.thumbnailImageUrl
                                    }}
                                    productItems={[
                                        {
                                            label: translations.campaignEditor!.productSKU,
                                            value: product.sku
                                        },
                                        ...(product.price ? [
                                            {
                                                label: translations.campaignEditor!.productPrice,
                                                value: product.price && Number(product.price).toLocaleString(locale, {
                                                    style: 'currency',
                                                    currency: selectedWebsite.currencyCode || 'USD'
                                                })
                                            }
                                        ] : [])
                                    ]}
                                    action={
                                        <Box sx={{ width: '100%' }}>
                                            {!hasUnpinningRuleApplied
                                                && <ProductPinButton
                                                    size="small"
                                                    disableRipple
                                                    isPinned={true}
                                                    hasUnpinningRuleApplied={hasUnpinningRuleApplied}
                                                >
                                                    <Icons.PushPin fontSize='small' />
                                                </ProductPinButton>
                                            }
                                            <ProductLabel>
                                                {product.position + 1}
                                            </ProductLabel>
                                        </Box>
                                    }
                                    actionOnHover={
                                        <Box>
                                            <ProductPinButton
                                                size="small"
                                                disableRipple
                                                isPinned={true}
                                                hasUnpinningRuleApplied={hasUnpinningRuleApplied}
                                                onClick={() => onItemSelect(product)}
                                            >
                                                <Icons.PushPin fontSize='small' />
                                                &nbsp;
                                                {translations.campaignEditor!.productUnpin}
                                            </ProductPinButton>
                                            <ProductLabel>
                                                {
                                                    addedProductIdsToSlotIndexMap[product.groupId] >= 0
                                                        ? translations.campaignEditor!.productListSlotLabel
                                                            .replace('__slotNumber__', (addedProductIdsToSlotIndexMap[product.groupId] + 1).toString())
                                                        : product.position + 1
                                                }
                                            </ProductLabel>
                                        </Box>
                                    }
                                />
                            </Container>
                        );
                    }))
                }
            </Grid>
        );
    };

export default ProductList;
