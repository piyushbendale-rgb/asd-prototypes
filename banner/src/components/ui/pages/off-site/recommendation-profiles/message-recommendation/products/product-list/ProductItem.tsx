import { useFormikContext } from 'formik';
import { PinType } from '@/enums/pinning';
import { RecommendationType } from '@/enums/rec-type';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import Radio from '@/components/ui/common/elements/input/Radio';
import Button from '@/components/ui/common/elements/input/Button/Index';
import { ProductCard } from '@/components/ui/common/product-card/Index';
import useSyncExternalWindowStore from '@/hooks/useSyncExternalWindowStore';
import { RecommendationProductType } from '@/models/EmailRecommendationProfiles';
import { setActiveSectionAction } from '@/store/email-recommendation-editor/action';
import { getProductDetailsAction } from '@/store/email-recommendation-products/action';
import { handlePinAction, handleUnpinAction } from '@/store/email-recommendation-profiles/pin-action';
import { useAppDispatch, useSelectedWebsite, useTranslation, useAppSelector, RootState } from '@/store';
import { FormData } from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/MessageRecommendationForm';
import { REC_TYPE_LABELS } from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/products/constants';
import { Container, ChipContainer, PinContainer, ButtonContainer, PinBox, ProductWrapper, ProductLabel, ProductPinButton, ChipItem, RadioGroup, RadioLabel } from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/products/product-list/styles/ProductItem.style';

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
        const pinProducts = useSyncExternalWindowStore('emailRecommendationsPinProducts');
        const { recTypes } = useAppSelector((state: RootState) => state.emailRecommendationProfilesState);

        const getRecTypeLabel = ({ recType }: RecommendationProductType) => {
            if (recType === RecommendationType.topSellAtt || recType === RecommendationType.topSellAttManual) {
                return values.recType === 'trending' && values.trendingType === 'brand'
                    ? translations.marketingAutomation!.trendingBrand
                    : translations.marketingAutomation!.trendingCategory;
            }

            return recType ? translations.marketingAutomation![REC_TYPE_LABELS?.[recType] || ''] ?? null : null;
        };
        const pinButtons = [
            { label: translations.marketingAutomation!['productPin-top'], type: PinType.PIN_TYPE_TOP },
            { label: translations.marketingAutomation!['productPin-here'], type: PinType.PIN_TYPE_HERE }
        ];

        return (
            <ProductWrapper
                dimmed={
                    Boolean(
                        values?.presets?.limit
                        && index + 1 > values.presets.limit
                    )
                }
                draggable={true}
                sx={{
                    display: 'flex',
                    cursor: 'move',
                    position: 'relative'
                }}
                onDragStart={(e: React.DragEvent) => {
                    e.dataTransfer.setData('application/json', JSON.stringify(product));
                }}
                onDrop={(e: React.DragEvent) => {
                    e.preventDefault();
                    const draggedData = e.dataTransfer.getData('application/json');
                    setFieldValue(
                        'pinningRules',
                        handlePinAction(PinType.PIN_BY_DRAG, values.pinningRules, JSON.parse(draggedData), index, values.recType === recTypes.HAND_PICKED)
                    );
                }}
                onDragEnter={(e: React.DragEvent) => e.preventDefault()}
                onDragOver={(e: React.DragEvent) => e.preventDefault()}
                onDoubleClick={() => {
                    if (pinProducts?.[product.id]) return;
                    setFieldValue(
                        'pinningRules',
                        handlePinAction(PinType.PIN_BY_DOUBLE_CLICK, values.pinningRules, product, index, values.recType === recTypes.HAND_PICKED)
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
                                label: product.sku ? translations.marketingAutomation!.productSKU : translations.marketingAutomation!.productUID,
                                value: product.sku ?? product.id
                            },
                            {
                                label: translations.marketingAutomation!.productPrice,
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
                            <PinContainer isPinnedProduct={Boolean(pinProducts?.[product.id])}>
                                {pinProducts?.[product.id] ? (
                                    <ProductPinButton
                                        size='small'
                                        disableRipple
                                        isPinned={true}
                                        onClick={() => {
                                            setFieldValue('pinningRules',
                                                handleUnpinAction(values.pinningRules, product, values.recType === recTypes.HAND_PICKED)
                                            );
                                        }}
                                    >
                                        <span>{translations.marketingAutomation!.productUnpin}</span>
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
                                            &nbsp; {translations.marketingAutomation!.productPin}
                                            <PinBox>
                                                {pinButtons.map(({ label, type }) => (
                                                    <Button
                                                        key={type}
                                                        size='small'
                                                        variant='contained'
                                                        disableRipple
                                                        onClick={() => {
                                                            setFieldValue('pinningRules',
                                                                handlePinAction(type, values.pinningRules, product, index)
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
                                    && values.recType !== recTypes.HAND_PICKED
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
                                                label={translations.marketingAutomation!.hideToggleRadioButtonLabel}
                                            />
                                            <RadioLabel
                                                control={<Radio />}
                                                value={'show'}
                                                isSelected={Boolean(pinningRule?.float)}
                                                label={translations.marketingAutomation!.showToggleRadioButtonLabel}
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
                                {translations.marketingAutomation!.viewDetailsButtonLabel}
                            </Button>
                        </ButtonContainer>
                    </ProductCard>
                </Container>
            </ProductWrapper>
        );
    };

export default ProductItem;
