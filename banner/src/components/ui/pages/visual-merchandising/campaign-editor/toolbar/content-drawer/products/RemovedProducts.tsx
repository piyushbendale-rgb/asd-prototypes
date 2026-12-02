import { Product } from '@/models/SearchProducts';
import Box from '@/components/ui/common/elements/layout/Box';
import NoData from '@/components/ui/common/no-data-box/Index';
import useSyncExternalWindowStore from '@/hooks/useSyncExternalWindowStore';
import { RootState, useAppSelector, useAppDispatch, useTranslation } from '@/store';
import { setChildCampaignEditorFormAction, setParentCampaignEditorFormStateAction } from '@/store/campaign-editor/action';
import ProductList from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/products/ProductList';

const RemovedProducts = () => {
    const { translations } = useTranslation();
    const appDispatch = useAppDispatch();
    const {
        childCampaignEditorFormState,
        currentCampaignIndex,
        parentCampaignEditorState,
        experimentLiveState
    } = useAppSelector((state: RootState) => state.campaignEditorState);

    const searchProductDetailsMap = useSyncExternalWindowStore('campaign-searchProductDetailsMap');
    const { removedProducts, removedProductIdsMap } = experimentLiveState !== 'EMPTY' ? childCampaignEditorFormState[currentCampaignIndex] : parentCampaignEditorState;

    const handleProductSelect = (product: Product) => {
        const updatedRemovedProductIdsMap = { ...removedProductIdsMap };
        delete updatedRemovedProductIdsMap[product.groupId];

        if (experimentLiveState !== 'EMPTY') {
            appDispatch(setChildCampaignEditorFormAction('REMOVED_PRODUCTS', {
                removedProducts: removedProducts.filter(p => p.code !== product.groupId),
                removedProductIdsMap: updatedRemovedProductIdsMap
            }, true));
        } else {
            appDispatch(setParentCampaignEditorFormStateAction('REMOVED_PRODUCTS', {
                removedProducts: removedProducts.filter(p => p.code !== product.groupId),
                removedProductIdsMap: updatedRemovedProductIdsMap
            }, true));
        }
    };

    return (
        <Box sx={{ padding: '16px' }}>
            {
                removedProducts.length === 0
                    ? <NoData text={translations.campaignEditor!.productsTabRemoveProductsNoData}></NoData>
                    : <ProductList
                        products={removedProducts
                            .filter(p => !!searchProductDetailsMap?.[p.code])
                            .map(p => searchProductDetailsMap?.[p.code]) as Product[]}
                        onItemSelect={(product: Product) => handleProductSelect(product)}
                        type='RemovedProducts'
                    />
            }
        </Box>
    );
};

export default RemovedProducts;
