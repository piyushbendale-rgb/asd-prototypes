import React, { useState } from 'react';
import { useFormikContext } from 'formik';
import { PinType } from '@/enums/pinning';
import { Product } from '@/models/SearchProducts';
import Noimage from '@/assets/images/no-image.png';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import Radio from '@/components/ui/common/elements/input/Radio';
import useSyncExternalWindowStore from '@/hooks/useSyncExternalWindowStore';
import { RecommendationProductType } from '@/models/BundleRecommendationProfiles';
import { MiniProductCard } from '@/components/ui/common/mini-product-card/Index';
import { useTranslation, useSelectedWebsite, useAppSelector, RootState } from '@/store';
import { FormData } from '@/components/ui/pages/on-site/bundle-profiles/RecommendationForm';
import { handlePinAction, handleUnpinAction } from '@/store/bundle-recommendation-profiles/pin-action';
import PinForm from '@/components/ui/pages/on-site/bundle-profiles/toolbar/content-drawer/pins/PinForm';
import { PIN_LIMIT } from '@/components/ui/pages/on-site/bundle-profiles/toolbar/content-drawer/pins/ProductList';
import { ProductLabel, PinContainer, RadioGroup, RadioLabel, ProductPinAction, ProductAction, Container } from '@/components/ui/pages/on-site/bundle-profiles/toolbar/content-drawer/pins/styles/ProductItem.style';

const ProductItem: React.FC<
    {
        product: Product;
    }
> = (
    {
        product,
    }
) => {

        const selectedWebsite = useSelectedWebsite();
        const { translations, locale } = useTranslation();
        const [showPinForm, setShowPinForm] = useState(false);
        const { setFieldValue, values } = useFormikContext<FormData>();
        const pinningRule = values.pinningRules?.find(item => item.uid === product.uid);
        const pinProducts = useSyncExternalWindowStore('bundleRecommendationsPinProducts');
        const { recTypes } = useAppSelector((state: RootState) => state.bundleRecommendationProfilesState);

        const recommendedProduct: RecommendationProductType = {
            id: product.uid,
            name: product.name,
            sku: product.sku,
            price: product.price,
            imageUrl: product.thumbnailImageUrl
        };

        const isBundleSeed = [
            recTypes.CROSS_SELL_BUNDLE,
            recTypes.SEARCH_CROSS_SELL_BUNDLE,
            recTypes.TRENDING_BUNDLE,
            recTypes.SESSION_BUNDLE
        ].includes(values.recType);

        const isPinLimitReached = !pinProducts?.[product.uid] && (values.pinningRules?.length ?? 0) >= (isBundleSeed ? PIN_LIMIT - 1 : PIN_LIMIT);

        const handleClick = (position: number = 0) => {
            const lastPinnedPosition = values.pinningRules?.[values.pinningRules.length - 1]?.slot ?? -1;
            const updatedPinningRules = pinProducts?.[recommendedProduct.id]
                ? handleUnpinAction(values.pinningRules, recommendedProduct, values.recType === recTypes.HAND_PICKED_BUNDLE)
                : handlePinAction(PinType.PIN_TYPE_HERE, values.pinningRules, recommendedProduct, position > 0 ? position - 1 : lastPinnedPosition + 1, values.recType === recTypes.HAND_PICKED_BUNDLE, isBundleSeed);
            setFieldValue('pinningRules', updatedPinningRules);
            setShowPinForm(false);
        };

        return (
            <Container
                isPinnedProduct={Boolean(pinProducts?.[product.uid])}
                isShowPinForm={showPinForm}
                sx={isPinLimitReached ? { opacity: 0.5, pointerEvents: 'none' } : undefined}
            >
                <MiniProductCard
                    title={product.name}
                    media={{
                        title: product.name,
                        image: product.thumbnailImageUrl ?? Noimage.src
                    }}
                    productItems={showPinForm ? [] : [
                        {
                            label: translations.bundleProfiles!.productSKU,
                            value: product.sku || '-'
                        },
                        ...(
                            product.price ? [
                                {
                                    label: translations.bundleProfiles!.productPrice,
                                    value: product.price && Number(product.price).toLocaleString(locale, {
                                        style: 'currency',
                                        currency: selectedWebsite.currencyCode || 'USD'
                                    })
                                }
                            ] : []
                        )
                    ]}
                    action={
                        <Box sx={{ width: '100%' }}>
                            {
                                (Boolean(pinProducts?.[product.uid]))
                                    ? <><ProductPinAction>
                                        <Icons.PushPinOutlined />
                                    </ProductPinAction></>
                                    : showPinForm
                                        ? <ProductAction
                                            pinFormOpen={showPinForm}
                                            onClick={() => setShowPinForm(false)}
                                        >
                                            <Icons.Close />
                                        </ProductAction>
                                        : <ProductAction
                                            pinFormOpen={showPinForm}
                                            onClick={() => {
                                                values.recType === recTypes.HAND_PICKED_BUNDLE
                                                    ? handleClick()
                                                    : setShowPinForm(true);
                                            }}
                                        >
                                            <Icons.PushPinOutlined sx={{ transform: 'rotate(45deg)' }} />
                                        </ProductAction>
                            }
                            {pinningRule
                                && <ProductLabel>
                                    {pinningRule?.slot + 1}
                                </ProductLabel>
                            }
                        </Box>
                    }
                    actionOnHover={
                        Boolean(pinProducts?.[product.uid]) &&
                        <PinContainer>
                            <ProductPinAction
                                onClick={() => handleClick()}
                            >
                                <span>{translations.bundleProfiles!.productUnpin}</span>
                                <Icons.PushPinOutlined fontSize='small' />
                            </ProductPinAction>
                            {
                                values.recType !== recTypes.HAND_PICKED_BUNDLE
                                && (
                                    <RadioGroup
                                        row
                                        value={pinningRule?.float ? 'show' : 'hide'}
                                        onChange={(e) => setFieldValue('pinningRules',
                                            values.pinningRules?.map((p) =>
                                                p.uid === product.uid
                                                    ? {
                                                        ...p,
                                                        float: e.target.value === 'show',
                                                    }
                                                    : p
                                            )
                                        )}
                                    >
                                        <RadioLabel
                                            control={<Radio />}
                                            value={'hide'}
                                            isSelected={!Boolean(pinningRule?.float)}
                                            label={translations.bundleProfiles!.hideToggleRadioButtonLabel}
                                        />
                                        <RadioLabel
                                            control={<Radio />}
                                            value={'show'}
                                            isSelected={Boolean(pinningRule?.float)}
                                            label={translations.bundleProfiles!.showToggleRadioButtonLabel}
                                        />
                                    </RadioGroup>
                                )
                            }
                        </PinContainer>
                    }
                >
                    {
                        showPinForm &&
                        <PinForm
                            handleClick={handleClick}
                            handleReset={() => setShowPinForm(false)}
                        />
                    }
                </MiniProductCard >
            </Container >

        );
    };

export default ProductItem;
