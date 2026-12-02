import * as React from 'react';
import { Product } from '@/models/SearchProducts';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import Grid from '@/components/ui/common/elements/layout/Grid';
import { ProductCard } from '@/components/ui/common/product-card/Index';
import { useAppSelector, useTranslation, RootState, useSelectedWebsite } from '@/store';
import ProductListSkeleton from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/products/ProductListSkeleton';
import { ProductAction, ProductLabel, Container } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/products/styles/Common.style';

const ProductList: React.FC<
    {
        products: Product[];
        onItemSelect?: (_item: Product) => void;
        type: 'AddedProducts' | 'RemovedProducts' | 'BulkImportProducts'
    }
> = (
    {
        products,
        onItemSelect,
        type
    }
) => {

        const selectedWebsite = useSelectedWebsite();
        const { translations, locale } = useTranslation();
        const {
            childCampaignEditorFormState,
            currentCampaignIndex,
            experimentLiveState,
            parentCampaignEditorState
        } = useAppSelector((state: RootState) => state.campaignEditorState);
        const { findProductListLoading } = useAppSelector((state: RootState) => state.campaignSearchProductsState);
        const { addedProductIdsToSlotIndexMap } = experimentLiveState !== 'EMPTY' ? childCampaignEditorFormState[currentCampaignIndex] : parentCampaignEditorState;

        return (
            <ProductListSkeleton loading={findProductListLoading}>
                <Grid container mt={1}>
                    {
                        React.Children.toArray(products?.map((product, _index) => {
                            return (
                                <Container
                                    {...(type !== 'BulkImportProducts'
                                        && onItemSelect
                                        ? {
                                            isPinnedProduct: Object.hasOwn(addedProductIdsToSlotIndexMap, product.groupId),
                                            onClick: () => onItemSelect(product)
                                        } : {}
                                    )
                                    }
                                >
                                    <ProductCard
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
                                            onItemSelect ?
                                                <Box sx={{ width: '100%' }}>
                                                    {
                                                        type === 'AddedProducts'
                                                        && <ProductAction isPinnedProduct={true}>
                                                            {product?.groupId in addedProductIdsToSlotIndexMap
                                                                ? <Icons.Remove />
                                                                : <Icons.Add />
                                                            }
                                                        </ProductAction>
                                                    }
                                                    {
                                                        type === 'AddedProducts' &&
                                                        addedProductIdsToSlotIndexMap[product.groupId] >= 0 &&
                                                        <ProductLabel>
                                                            {
                                                                translations.campaignEditor!.productListSlotLabel
                                                                    .replace('__slotNumber__', (addedProductIdsToSlotIndexMap[product.groupId] + 1).toString())
                                                            }
                                                        </ProductLabel>
                                                    }
                                                    {
                                                        type === 'RemovedProducts'
                                                        && <ProductAction isPinnedProduct={false}>
                                                            <Icons.Undo />
                                                        </ProductAction>
                                                    }
                                                </Box>
                                                : null
                                        }
                                    />
                                </Container>
                            );
                        }))
                    }
                </Grid>
            </ProductListSkeleton>
        );
    };

export default ProductList;
