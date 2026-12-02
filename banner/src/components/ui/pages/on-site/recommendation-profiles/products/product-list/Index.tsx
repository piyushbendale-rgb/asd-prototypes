import { useMemo } from 'react';
import { useFormikContext } from 'formik';
import { RootState, useAppSelector, useTranslation } from '@/store';
import Typography from '@/components/ui/common/elements/layout/Typography';
import useSyncExternalWindowStore from '@/hooks/useSyncExternalWindowStore';
import { FormData } from '@/components/ui/pages/on-site/recommendation-profiles/RecommendationForm';
import { computeDisplayRecommendedProductList } from '@/store/site-recommendation-profiles/pin-action';
import NoPreview from '@/components/ui/pages/on-site/recommendation-profiles/products/product-list/NoPreview';
import ProductItem from '@/components/ui/pages/on-site/recommendation-profiles/products/product-list/ProductItem';
import ProductPlaceholder from '@/components/ui/pages/on-site/recommendation-profiles/products/product-list/ProductPlaceholder';
import ProductListSkeleton from '@/components/ui/pages/on-site/recommendation-profiles/products/product-list/ProductListSkeleton';
import { Container, Title, RecommendedWrapper, RecommendedProductsContainer, Note } from '@/components/ui/pages/on-site/recommendation-profiles/products/product-list/styles/Index.style';

const ProductList: React.FC<{}> = () => {
    const { translations } = useTranslation();
    const { values } = useFormikContext<FormData>();
    const pinProducts = useSyncExternalWindowStore('siteRecommendationsPinProducts');
    const recommendedProducts = useSyncExternalWindowStore('siteRecommendationsRecommendedProducts');
    const { recTypes } = useAppSelector((state: RootState) => state.siteRecommendationProfilesState);
    const { isRecommendedProductsLoading, seedProduct } = useAppSelector((state: RootState) => state.siteRecommendationProductsState);

    const productList = useMemo(() => computeDisplayRecommendedProductList(values.pinningRules, values.presets?.blockedItems),
        // eslint-disable-next-line react-hooks/exhaustive-deps
        [recommendedProducts, pinProducts, values.pinningRules, values.presets?.blockedItems]
    );

    return (
        <>
            {
                [recTypes.SESSION, recTypes.PERSONAL].includes(values.recType)
                && <Note><Typography>{translations.recommendationProfiles!.topSellersPreviewNote}</Typography></Note>
            }
            <Container>

                <Title>
                    {translations.recommendationProfiles!.formRecommendedProducts}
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
