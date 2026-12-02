import { useMemo, useState } from 'react';
import { Product } from '@/models/SearchProducts';
import Box from '@/components/ui/common/elements/layout/Box';
import NoData from '@/components/ui/common/no-data-box/Index';
import useSyncExternalWindowStore from '@/hooks/useSyncExternalWindowStore';
import ProductSearchBox from '@/components/ui/common/product-search-bar/Index';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import { CampaignEditorSettingsTypes } from '@/enums/campaign-editor-navigation-types';
import { unpinProductAction } from '@/store/campaign-editor/enhance-pin-product-action';
import { computeProductListWithInlineBanners } from '@/store/campaign-editor/product-action';
import ProductList from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/pins/ProductList';
import { Container } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/pins/styles/PinnedProducts.style';

type ProductWithPosition = Product & { position: number };

const PinnedProducts = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const [searchInput, setSearchInput] = useState('');
    const { searchProductIds } = useAppSelector((state: RootState) => state.campaignSearchProductsState);
    const {
        uiLockState,
        childCampaignEditorFormState,
        currentCampaignIndex,
        experimentLiveState,
        parentCampaignEditorState,
        tillPage
    } = useAppSelector((state: RootState) => state.campaignEditorState);
    const currentCampaign = experimentLiveState !== 'EMPTY' ? childCampaignEditorFormState[currentCampaignIndex] : parentCampaignEditorState;
    const { addedProducts, addedProductIdsToSlotIndexMap, removedProductIdsMap, contents } = currentCampaign;
    const searchProductDetailsMap = useSyncExternalWindowStore('campaign-searchProductDetailsMap');

    const getfilterProducts = () => {
        const productList = computeProductListWithInlineBanners(
            tillPage,
            searchProductIds,
            addedProducts,
            addedProductIdsToSlotIndexMap,
            removedProductIdsMap,
            contents
        );

        const sortedProducts = productList
            .reduce((acc, curr, index) => {
                if (typeof curr === 'string' && Object.hasOwn(addedProductIdsToSlotIndexMap, curr) && searchProductDetailsMap?.[curr]) {
                    acc.push({ ...searchProductDetailsMap[curr], position: index });
                }
                return acc;
            }, [] as ProductWithPosition[]);

        if (!searchInput) return sortedProducts;

        return sortedProducts
            .filter(p => {
                const formattedSearchInput = searchInput.toLowerCase();
                return p?.sku?.toLowerCase().includes(formattedSearchInput) || p?.name?.toLowerCase().includes(formattedSearchInput);
            });
    };

    // eslint-disable-next-line react-hooks/exhaustive-deps
    const filteredProducts = useMemo(() => getfilterProducts(), [searchInput, addedProducts, getfilterProducts]);

    return (
        <Container>
            <ProductSearchBox
                searchValue={searchInput}
                translation={translations.campaignEditor!.searchProducts}
                handleOnSearchChange={(search: string) => setSearchInput(search)}
                isLocked={uiLockState[CampaignEditorSettingsTypes.PINS]}
            />

            <Box sx={{ my: '8px' }}>
                <NoData text={translations.campaignEditor!.pinnedProductsTabDescription
                    .replace('__addedProductsLength__', `${addedProducts.length}`)} />
            </Box>

            <Box sx={{ my: '8px' }}>
                {filteredProducts.length === 0
                    ? <Box sx={{ mt: '20px' }}>
                        <NoData text={translations.campaignEditor!.productListNoMatchText} />
                    </Box>
                    : <ProductList
                        products={filteredProducts}
                        onItemSelect={(product: Product) => {
                            appDispatch(unpinProductAction(product));
                        }}
                    />}
            </Box>
        </Container>
    );
};

export default PinnedProducts;
