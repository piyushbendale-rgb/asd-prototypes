import { useMemo } from 'react';
import { useFormikContext } from 'formik';
import { RootState, useAppSelector, useTranslation } from '@/store';
import Typography from '@/components/ui/common/elements/layout/Typography';
import useSyncExternalWindowStore from '@/hooks/useSyncExternalWindowStore';
import { FormData } from '@/components/ui/pages/on-site/bundle-profiles/RecommendationForm';
import NoPreview from '@/components/ui/pages/on-site/bundle-profiles/products/product-list/NoPreview';
import { computeDisplayRecommendedProductList } from '@/store/bundle-recommendation-profiles/pin-action';
import ProductItem from '@/components/ui/pages/on-site/bundle-profiles/products/product-list/ProductItem';
import ProductPlaceholder from '@/components/ui/pages/on-site/bundle-profiles/products/product-list/ProductPlaceholder';
import ProductListSkeleton from '@/components/ui/pages/on-site/bundle-profiles/products/product-list/ProductListSkeleton';
import { Container, Title, RecommendedWrapper, RecommendedProductsContainer, Note } from '@/components/ui/pages/on-site/bundle-profiles/products/product-list/styles/Index.style';

const ProductList: React.FC<{}> = () => {
    const { translations } = useTranslation();
    const { values } = useFormikContext<FormData>();
    const { recTypes } = useAppSelector((state: RootState) => state.bundleRecommendationProfilesState);
    const pinProducts = useSyncExternalWindowStore('bundleRecommendationsPinProducts');
    const recommendedProducts = useSyncExternalWindowStore('bundleRecommendationsRecommendedProducts');
    const { isRecommendedProductsLoading, seedProduct } = useAppSelector((state: RootState) => state.bundleRecommendationProductsState);

    const productList = useMemo(() =>
        computeDisplayRecommendedProductList(values.pinningRules, values.presets?.blockedItems),
        // eslint-disable-next-line react-hooks/exhaustive-deps
        [recommendedProducts, pinProducts, values.pinningRules, values.presets?.blockedItems]);

    return (
        <>
            {
                [recTypes.SESSION_BUNDLE].includes(values.recType)
                && <Note><Typography>{translations.bundleProfiles!.topSellersPreviewNote}</Typography></Note>
            }
            <Container>
                <Title>
                    {translations.bundleProfiles!.formRecommendedProducts}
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
                                            : values.recType !== recTypes.HAND_PICKED_BUNDLE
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
