import { useMemo } from 'react';
import { useFormikContext } from 'formik';
import { RootState, useAppSelector, useTranslation } from '@/store';
import Typography from '@/components/ui/common/elements/layout/Typography';
import useSyncExternalWindowStore from '@/hooks/useSyncExternalWindowStore';
import { computeDisplayRecommendedProductList } from '@/store/email-recommendation-profiles/pin-action';
import { FormData } from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/MessageRecommendationForm';
import NoPreview from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/products/product-list/NoPreview';
import ProductItem from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/products/product-list/ProductItem';
import ProductPlaceholder from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/products/product-list/ProductPlaceholder';
import ProductListSkeleton from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/products/product-list/ProductListSkeleton';
import { Container, Title, RecommendedWrapper, RecommendedProductsContainer, Note } from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/products/product-list/styles/Index.style';

const ProductList: React.FC<{}> = () => {
    const { translations } = useTranslation();
    const { values } = useFormikContext<FormData>();
    const pinProducts = useSyncExternalWindowStore('emailRecommendationsPinProducts');
    const recommendedProducts = useSyncExternalWindowStore('emailRecommendationsRecommendedProducts');
    const { recTypes } = useAppSelector((state: RootState) => state.emailRecommendationProfilesState);
    const { isRecommendedProductsLoading, seedProduct } = useAppSelector((state: RootState) => state.emailRecommendationProductsState);

    const productList = useMemo(() => computeDisplayRecommendedProductList(values.pinningRules, values.presets?.blockedItems),
        // eslint-disable-next-line react-hooks/exhaustive-deps
        [recommendedProducts, pinProducts, values.pinningRules, values.presets?.blockedItems]
    );

    return (
        <>
            {
                [recTypes.SESSION, recTypes.PERSONAL].includes(values.recType)
                && <Note><Typography>{translations.marketingAutomation!.topSellersPreviewNote}</Typography></Note>
            }
            <Container>

                <Title>
                    {translations.marketingAutomation!.formRecommendedProducts}
                </Title>

                <RecommendedWrapper>
                    <RecommendedProductsContainer
                        loading={isRecommendedProductsLoading}
                        noData={Boolean(seedProduct) && !productList?.some(product => product !== null)}
                    >
                        <ProductListSkeleton loading={isRecommendedProductsLoading}>
                            {
                                seedProduct && !productList?.some(product => product !== null)
                                    ? (
                                        <NoPreview />
                                    )
                                    : productList?.map((product, index) => (
                                        product
                                            ? (
                                                <ProductItem
                                                    key={product.id}
                                                    product={product}
                                                    index={index}
                                                />
                                            )
                                            : values.recType !== recTypes.HAND_PICKED
                                                ? (
                                                    <ProductPlaceholder
                                                        key={`placeholder-${index}`}
                                                        index={index}
                                                    />
                                                )
                                                : null
                                    ))
                            }
                        </ProductListSkeleton>
                    </RecommendedProductsContainer>
                </RecommendedWrapper>
            </Container>
        </>
    );
};

export default ProductList;
