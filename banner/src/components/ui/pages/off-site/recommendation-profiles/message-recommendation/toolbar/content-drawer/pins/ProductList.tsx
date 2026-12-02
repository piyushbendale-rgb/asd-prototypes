import React from 'react';
import { useFormikContext } from 'formik';
import { Product } from '@/models/SearchProducts';
import Grid from '@/components/ui/common/elements/layout/Grid';
import { useAppSelector, RootState, useTranslation } from '@/store';
import useSyncExternalWindowStore from '@/hooks/useSyncExternalWindowStore';
import { FormData } from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/MessageRecommendationForm';
import ProductItem from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/toolbar/content-drawer/pins/ProductItem';
import { Note } from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/toolbar/content-drawer/pins/styles/ProductList.style';
import ProductListSkeleton from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/toolbar/content-drawer/pins/ProductListSkeleton';

export const PIN_LIMIT = 20;

const ProductList: React.FC<
    {
        products: Product[];
    }
> = (
    {
        products
    }
) => {
        const { translations } = useTranslation();
        const { values } = useFormikContext<FormData>();
        const { recTypes } = useAppSelector((state: RootState) => state.emailRecommendationProfilesState);
        const { isFindProductsLoading } = useAppSelector((state: RootState) => state.emailRecommendationProductsState);
        const pinProducts = useSyncExternalWindowStore('emailRecommendationsPinProducts');

        return (
            <ProductListSkeleton loading={isFindProductsLoading}>
                {values.recType === recTypes.HAND_PICKED
                    && (values.pinningRules?.length ?? 0) >= PIN_LIMIT
                    && <Note>
                        {translations.marketingAutomation!.handPickedPinLimitNote}
                    </Note>
                }
                <Grid container mt={1}>
                    {
                        React.Children.toArray(products?.map((product) => (
                            <ProductItem
                                key={`${Boolean(pinProducts?.[product.uid]) && 'pin-'}${product.uid}`}
                                product={product}
                            />
                        )))
                    }
                </Grid>
            </ProductListSkeleton >
        );
    };

export default ProductList;
