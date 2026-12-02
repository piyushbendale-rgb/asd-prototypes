import { useEffect } from 'react';
import { useFormikContext } from 'formik';
import Box from '@/components/ui/common/elements/layout/Box';
import { RootState, useAppDispatch, useAppSelector } from '@/store';
import Header from '@/components/ui/pages/on-site/recommendation-profiles/products/Header';
import NoPreview from '@/components/ui/pages/on-site/recommendation-profiles/products/NoPreview';
import Menubar from '@/components/ui/pages/on-site/recommendation-profiles/products/menubar/Index';
import { FormData } from '@/components/ui/pages/on-site/recommendation-profiles/RecommendationForm';
import ProductDetails from '@/components/ui/pages/on-site/recommendation-profiles/products/ProductDetails';
import ProductList from '@/components/ui/pages/on-site/recommendation-profiles/products/product-list/Index';
import { Container, RecommendationContainer } from '@/components/ui/pages/on-site/recommendation-profiles/products/styles/Index.style';
import { fetchBlockedItemsAction, getProductListAction, getRecommendedProductsAction, getSearchCrossSellTermsAction } from '@/store/site-recommendation-products/action';

const Preview: React.FC<{}> = () => {
    const appDispatch = useAppDispatch();
    const { values } = useFormikContext<FormData>();
    const { recTypes } = useAppSelector((state: RootState) => state.siteRecommendationProfilesState);
    const { selectedProduct } = useAppSelector((state: RootState) => state.siteRecommendationProductsState);
    const { allowedFeatures } = useAppSelector((state: RootState) => state.siteRecommendationEditorState);

    useEffect(() => {
        if (values.recType === recTypes.HAND_PICKED) return;
        if (values.recType === 'search-cross-sell') {
            appDispatch(getSearchCrossSellTermsAction());
        }
        if (values.customType !== 'dynamic') {
            // Dynamic is called for getProductListAction
            appDispatch(getRecommendedProductsAction(values));
        }
        appDispatch(getProductListAction(values.customType === 'dynamic', {
            q: values.presets?.searchTerm || '',
            filter: values.filter || {},
            boost: values.boost || {}
        }, true));
        appDispatch(fetchBlockedItemsAction(values.presets?.blockedItems || []));
        // TODO: Later we can asses if having a common compute is better or we need to continue to all search from each toolbar
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return (
        <>
            {
                allowedFeatures['show-preview']
                    ? <Container>
                        {selectedProduct && <Header />}
                        <RecommendationContainer>
                            <Menubar />
                            <ProductList />
                        </RecommendationContainer>
                    </Container>
                    : <NoPreview />
            }
            {
                selectedProduct
                && <Box sx={{ width: '300px', flexShrink: 0, minWidth: 0 }}>
                    <ProductDetails />
                </Box>
            }
        </>
    );
};

export default Preview;
