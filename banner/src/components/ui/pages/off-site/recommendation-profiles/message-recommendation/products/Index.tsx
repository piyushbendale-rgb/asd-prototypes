import { useEffect } from 'react';
import { useFormikContext } from 'formik';
import Box from '@/components/ui/common/elements/layout/Box';
import { RootState, useAppDispatch, useAppSelector } from '@/store';
import Header from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/products/Header';
import NoPreview from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/products/NoPreview';
import Menubar from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/products/menubar/Index';
import { FormData } from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/MessageRecommendationForm';
import ProductDetails from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/products/ProductDetails';
import ProductList from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/products/product-list/Index';
import { fetchBlockedItemsAction, getProductListAction, getRecommendedProductsAction } from '@/store/email-recommendation-products/action';
import { Container, RecommendationContainer } from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/products/styles/Index.style';

const Preview: React.FC<{}> = () => {
    const appDispatch = useAppDispatch();
    const { values } = useFormikContext<FormData>();
    const { recTypes } = useAppSelector((state: RootState) => state.emailRecommendationProfilesState);
    const { selectedProduct } = useAppSelector((state: RootState) => state.emailRecommendationProductsState);
    const { allowedFeatures } = useAppSelector((state: RootState) => state.emailRecommendationEditorState);

    useEffect(() => {
        if (values.recType === recTypes.HAND_PICKED) return;
        appDispatch(getRecommendedProductsAction(values));
        appDispatch(getProductListAction(values.recType === 'custom', {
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
