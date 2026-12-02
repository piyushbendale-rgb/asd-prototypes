import { useFormikContext } from 'formik';
import Noimage from '@/assets/images/no-image.png';
import Box from '@/components/ui/common/elements/layout/Box';
import { MiniProductCard } from '@/components/ui/common/mini-product-card/Index';
import { setActiveSectionAction } from '@/store/site-recommendation-editor/action';
import { getProductDetailsAction } from '@/store/site-recommendation-products/action';
import { useAppDispatch, useAppSelector, useSelectedWebsite, useTranslation } from '@/store';
import type { FormData } from '@/components/ui/pages/on-site/recommendation-profiles/RecommendationForm';
import { SeedProductContainer } from '@/components/ui/pages/on-site/recommendation-profiles/products/menubar/styles/SeedProduct.style';

const SeedProduct: React.FC<{}> = () => {
    const appDispatch = useAppDispatch();
    const selectedWebsite = useSelectedWebsite();
    const { translations, locale } = useTranslation();
    const { seedProduct } = useAppSelector((state) => state.siteRecommendationProductsState);
    const { values } = useFormikContext<FormData>();

    return (
        <>
            {seedProduct &&
                <SeedProductContainer>
                    <Box onClick={() => {
                        appDispatch(setActiveSectionAction(null));
                        appDispatch(getProductDetailsAction(seedProduct.uid));
                    }}>
                        <MiniProductCard
                            //TODO:  In Phase 2: we need to show better title and seed product with category or brand
                            {
                            ...(
                                !values.customType &&
                                    !['site', 'brand', 'category'].includes(values.trendingType || '')
                                    ? {
                                        topLabel:
                                            translations.recommendationProfiles?.similarRulesSeedProductColumnLabel ??
                                            'Seed Product',
                                    }
                                    : {}
                            )
                            }
                            title={seedProduct.name ?? ''}
                            media={{
                                title: seedProduct.name ?? '',
                                image: seedProduct.imageUrl ?? Noimage.src
                            }}
                            productItems={[
                                {
                                    label: translations.recommendationProfiles!.productPrice,
                                    value: seedProduct.price
                                        ? Number(seedProduct.price).toLocaleString(locale, {
                                            style: 'currency',
                                            currency: selectedWebsite.currencyCode || 'USD'
                                        })
                                        : '-'
                                }
                            ]}
                        />
                    </Box>
                </SeedProductContainer>
            }
        </>
    );
};

export default SeedProduct;
