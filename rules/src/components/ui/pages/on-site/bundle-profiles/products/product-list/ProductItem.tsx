import { useFormikContext } from 'formik';
import { PinType } from '@/enums/pinning';
import { RecommendationType } from '@/enums/rec-type';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import Radio from '@/components/ui/common/elements/input/Radio';
import Button from '@/components/ui/common/elements/input/Button/Index';
import { ProductCard } from '@/components/ui/common/product-card/Index';
import useSyncExternalWindowStore from '@/hooks/useSyncExternalWindowStore';
import { RecommendationProductType } from '@/models/BundleRecommendationProfiles';
import { setActiveSectionAction } from '@/store/bundle-recommendation-editor/action';
import { getProductDetailsAction } from '@/store/bundle-recommendation-products/action';
import { FormData } from '@/components/ui/pages/on-site/bundle-profiles/RecommendationForm';
import { REC_TYPE_LABELS } from '@/components/ui/pages/on-site/bundle-profiles/products/constants';
import { handlePinAction, handleUnpinAction } from '@/store/bundle-recommendation-profiles/pin-action';
import { useAppDispatch, useSelectedWebsite, useTranslation, useAppSelector, RootState } from '@/store';
import { Container, PinContainer, ButtonContainer, PinBox, ProductWrapper, ProductLabel, ProductPinButton, ChipItem, RadioGroup, RadioLabel, ChipContainer } from '@/components/ui/pages/on-site/bundle-profiles/products/product-list/styles/ProductItem.style';

const ProductItem: React.FC<
    {
        product: RecommendationProductType;
        index: number;
    }
> = (
    {
        product,
        index
    }) => {
        const appDispatch = useAppDispatch();
        const selectedWebsite = useSelectedWebsite();
        const { translations, locale } = useTranslation();
        const { values, setFieldValue } = useFormikContext<FormData>();
        const pinningRule = values.pinningRules?.find(item => item.uid === product.id);
        const pinProducts = useSyncExternalWindowStore('bundleRecommendationsPinProducts');
        const { recTypes } = useAppSelector((state: RootState) => state.bundleRecommendationProfilesState);

        const isBundleSeed = [
            recTypes.CROSS_SELL_BUNDLE,
            recTypes.SEARCH_CROSS_SELL_BUNDLE,
            recTypes.TRENDING_BUNDLE,
            recTypes.SESSION_BUNDLE
        ].includes(values.recType) && index === 0;

        const getRecTypeLabel = ({ recType }: RecommendationProductType) => {
            if (recType === RecommendationType.topSellAtt || recType === RecommendationType.topSellAttManual) {
                return values.recType === 'trending' && values.trendingType === 'brand'
                    ? translations.bundleProfiles!.trendingBrand
                    : translations.bundleProfiles!.trendingCategory;
            }

            return recType ? translations.bundleProfiles![REC_TYPE_LABELS?.[recType] || ''] ?? null : null;
        };
        const pinButtons = [
            { label: translations.bundleProfiles!['productPin-top'], type: PinType.PIN_TYPE_TOP },
            { label: translations.bundleProfiles!['productPin-here'], type: PinType.PIN_TYPE_HERE }
        ];

        return (
            <ProductWrapper
                dimmed={
                    isBundleSeed
                    || Boolean(
                        values?.presets?.limit
                        && index + 1 > values.presets.limit
                    )
                }
                draggable={!isBundleSeed}
                sx={{
                    display: 'flex',
                    cursor: 'move',
                    position: 'relative'
                }}
                onDragStart={(e: React.DragEvent) => {
                    e.dataTransfer.setData('application/json', JSON.stringify(product));
                }}
                onDrop={(e: React.DragEvent) => {
                    if (isBundleSeed) {
                        e.stopPropagation();
                        return;
                    }
                    e.preventDefault();
                    const draggedData = e.dataTransfer.getData('application/json');
                    setFieldValue(
                        'pinningRules',
                        handlePinAction(PinType.PIN_BY_DRAG, values.pinningRules, JSON.parse(draggedData), index, values.recType === recTypes.HAND_PICKED_BUNDLE, isBundleSeed)
                    );
                }}
                onDragEnter={(e: React.DragEvent) => e.preventDefault()}
                onDragOver={(e: React.DragEvent) => e.preventDefault()}
                onDoubleClick={() => {
                    if (isBundleSeed || pinProducts?.[product.id]) return;
                    setFieldValue(
                        'pinningRules',
                        handlePinAction(PinType.PIN_BY_DOUBLE_CLICK, values.pinningRules, product, index, values.recType === recTypes.HAND_PICKED_BUNDLE, isBundleSeed)
                    );
                }}
            >
                <Container isPinnedProduct={Boolean(pinProducts?.[product.id])}>
                    <ProductCard
                        title={product.name ?? ''}
                        media={{
                            title: product.name ?? '',
                            image: product.imageUrl ?? ''
                        }}
                        productItems={[
                            {
                                label: product.sku ? translations.bundleProfiles!.productSKU : translations.bundleProfiles!.productUID,
                                value: product.sku ?? product.id
                            },
                            {
                                label: translations.bundleProfiles!.productPrice,
                                value: product.price
                                    ? Number(product.price).toLocaleString(locale, {
                                        style: 'currency',
                                        currency: selectedWebsite.currencyCode || 'USD'
                                    })
                                    : '-'
                            },
                        ]}
                        action={
                            <Box>
                                {
                                    pinProducts?.[product.id] &&
                                    <ProductPinButton
                                        variant='contained'
                                        size='small'
                                        disableRipple
                                        isPinned={true}
                                    >
                                        <Icons.PushPinOutlined />
                                    </ProductPinButton>
                                }
                                <ProductLabel>
                                    {index + 1}
                                </ProductLabel>
                            </Box>
                        }
                        actionOnHover={
                            !isBundleSeed &&
                            <PinContainer isPinnedProduct={Boolean(pinProducts?.[product.id])}>
                                {pinProducts?.[product.id] ? (
                                    <ProductPinButton
                                        size='small'
                                        disableRipple
                                        isPinned={true}
                                        onClick={() => {
                                            setFieldValue('pinningRules',
                                                handleUnpinAction(values.pinningRules, product, values.recType === recTypes.HAND_PICKED_BUNDLE)
                                            );
                                        }}
                                    >
                                        <span>{translations.bundleProfiles!.productUnpin}</span>
                                        <Icons.PushPinOutlined fontSize='small' />
                                    </ProductPinButton>
                                ) : (
                                    <Box>
                                        <ProductPinButton
                                            variant='contained'
                                            size='small'
                                            disableRipple
                                            isPinned={false}
                                        >
                                            <Icons.PushPinOutlined sx={{ transform: 'rotate(45deg)' }} />
                                            &nbsp; {translations.bundleProfiles!.productPin}
                                            <PinBox>
                                                {pinButtons.map(({ label, type }) => (
                                                    <Button
                                                        key={type}
                                                        size='small'
                                                        variant='contained'
                                                        disableRipple
                                                        onClick={() => {
                                                            setFieldValue('pinningRules',
                                                                handlePinAction(type, values.pinningRules, product, index, values.recType === recTypes.HAND_PICKED_BUNDLE, isBundleSeed)
                                                            );
                                                        }}
                                                    >
                                                        {label}
                                                    </Button>
                                                ))}
                                            </PinBox>
                                        </ProductPinButton>
                                    </Box>
                                )}
                                {
                                    pinProducts?.[product.id]
                                    && values.recType !== recTypes.HAND_PICKED_BUNDLE
                                    && (
                                        <RadioGroup
                                            row
                                            value={pinningRule?.float ? 'show' : 'hide'}
                                            onChange={(e) => setFieldValue('pinningRules',
                                                values.pinningRules?.map((p) =>
                                                    p.uid === product.id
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
                                    )}
                            </PinContainer>
                        }
                    >
                        <>
                            {product.recType && getRecTypeLabel(product) && (
                                <span>
                                    <ChipContainer>
                                        <ChipItem
                                            size="small"
                                            label={getRecTypeLabel(product)}
                                        />
                                    </ChipContainer>
                                </span>
                            )}
                        </>
                        <ButtonContainer
                            onDoubleClick={(e) => e.stopPropagation()}
                            isTagPresent={product.recType && getRecTypeLabel(product)}
                        >
                            <Button
                                size='small'
                                variant='text'
                                onClick={(e) => {
                                    e.stopPropagation();
                                    appDispatch(setActiveSectionAction(null));
                                    appDispatch(getProductDetailsAction(product.id, product.recType, product.numCommon));
                                }}
                            >
                                {translations.bundleProfiles!.viewDetailsButtonLabel}
                            </Button>
                        </ButtonContainer>
                    </ProductCard>
                </Container>
            </ProductWrapper>
        );
    };

export default ProductItem;
