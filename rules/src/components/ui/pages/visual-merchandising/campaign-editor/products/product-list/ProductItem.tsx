import React from 'react';
import { PinType } from '@/enums/pinning';
import { Product } from '@/models/SearchProducts';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import Grid from '@/components/ui/common/elements/layout/Grid';
import { slotVariationsColors } from '@/store/campaign-editor/slice';
import Button from '@/components/ui/common/elements/input/Button/Index';
import { ProductCard } from '@/components/ui/common/product-card/Index';
import useSyncExternalWindowStore from '@/hooks/useSyncExternalWindowStore';
import { RootState, useAppDispatch, useAppSelector, useSelectedWebsite, useTranslation } from '@/store';
import { Cursor } from '@/components/ui/pages/visual-merchandising/campaign-editor/styles/Cursor.style';
import { useIsHighlighted } from '@/components/ui/pages/visual-merchandising/campaign-editor/products/useIsHighlighted';
import { ApplicableProductBoosts } from '@/components/ui/pages/visual-merchandising/campaign-editor/products/ApplicableProductBoosts';
import { removeProductAction, setCursorAction, pinProductAction, unpinProductAction, setDraggableBannerPositionAction } from '@/store/campaign-editor/enhance-pin-product-action';
import { PinBox, ProductItemSkeleton, ProductLabel, ProductPinButton, ProductRemoveButton } from '@/components/ui/pages/visual-merchandising/campaign-editor/products/product-list/styles/Index.style';

const ProductItem: React.FC<
    {
        position: number;
        product: Product;
        isPinningEnabled: boolean;
        onSlotClick?: (_index: number) => void;
        onSlotHover?: (_index: number) => void;
    }
> = (
    {
        position,
        product,
        isPinningEnabled,
        onSlotClick,
        onSlotHover,
    }
) => {

        const appDispatch = useAppDispatch();
        const selectedWebsite = useSelectedWebsite();
        const { translations, locale } = useTranslation();
        const isHighlighted = useIsHighlighted(position);
        const searchProductDetailsMap = useSyncExternalWindowStore('campaign-searchProductDetailsMap');

        const { fieldSorts } = useAppSelector((state: RootState) => state.fieldSortsState);
        const {
            childCampaignEditorFormState,
            currentCampaignIndex,
            experimentLiveState,
            parentCampaignEditorState,
            slotSelectionState: { mode, activeSlotIndex },
            tillPage
        } = useAppSelector((state: RootState) => state.campaignEditorState);
        const { unpinningRulesProducts } = useAppSelector((state: RootState) => state.campaignSearchProductsState);
        const { cursor, boosts, slots, addedProductIdsToSlotIndexMap, slotPositionMap } = experimentLiveState !== 'EMPTY' ? childCampaignEditorFormState[currentCampaignIndex] : parentCampaignEditorState;
        const hasUnpinningRuleApplied = product?.groupId in addedProductIdsToSlotIndexMap && unpinningRulesProducts.includes(product?.groupId);
        const hasProductPinned = product?.groupId in addedProductIdsToSlotIndexMap;
        const pinButtons = [
            { label: translations.campaignEditor!['productPin-top'], type: PinType.PIN_TYPE_TOP },
            { label: translations.campaignEditor!['productPin-here'], type: PinType.PIN_TYPE_HERE },
            { label: translations.campaignEditor!['productPin-cursor'], type: PinType.PIN_TYPE_CURSOR },
            { label: translations.campaignEditor!['productPin-prior'], type: PinType.PIN_TYPE_TILL_HERE },
        ];

        const pinProductHandler = (draggedProduct: any) => {
            if (draggedProduct && draggedProduct.position !== position && isPinningEnabled) {
                const productTobePinned = searchProductDetailsMap?.[draggedProduct.groupId];
                if (draggedProduct.isBanner) {
                    appDispatch(setDraggableBannerPositionAction(draggedProduct.banner, position));
                }
                else if (productTobePinned) {
                    appDispatch(pinProductAction(PinType.PIN_BY_DRAG, productTobePinned, position));
                }
            }
        };

        const productImageUrl = product?.matchedImageUrl || product?.thumbnailImageUrl;

        return (
            <>
                {product ? (
                    <Grid
                        item
                        xs={'auto'}
                        key={product.uid}
                        data-item-index={position}
                        draggable={isPinningEnabled}
                        sx={{
                            display: 'flex',
                            '&&': {
                                width: '100%',
                            },
                            cursor: (mode === 'create' || mode === 'edit')
                                ? 'pointer'
                                : (isPinningEnabled ? 'move' : 'default'),
                            position: 'relative',
                            ...((isHighlighted) && {
                                '& .MuiPaper-root': {
                                    boxShadow: `0 0 0 2px ${slotVariationsColors[slots[activeSlotIndex ?? 0]?.index ?? 0]}`,
                                    borderRadius: '8px',
                                    transition: 'box-shadow 0.1s ease-in-out',
                                },
                            }),
                            ...(slotPositionMap?.[position] !== undefined
                                && slotPositionMap?.[position] !== activeSlotIndex
                                && (mode === 'create' || mode === 'edit')
                                && {
                                opacity: 0.6,
                                filter: 'grayscale(50%)',
                            }),
                            // For Pins (Pinned and From Unpinning Rule)
                            ...(hasProductPinned
                                && (mode === 'create' || mode === 'edit')
                                && addedProductIdsToSlotIndexMap[product.groupId] !== activeSlotIndex
                                && {
                                opacity: 0.6,
                                filter: 'grayscale(50%)',
                            }),

                        }}
                        onClick={(e: React.MouseEvent<HTMLDivElement>) => {
                            // Allow selection in create/edit mode if position is unassigned or belongs to active (edit) slot and its not a pinned product
                            const canSelectSlot =
                                (mode === 'create' || mode === 'edit') &&
                                (
                                    (slotPositionMap?.[position] === undefined && !hasProductPinned
                                        || addedProductIdsToSlotIndexMap[product.groupId] === activeSlotIndex
                                    )
                                    || slotPositionMap?.[position] === activeSlotIndex
                                );

                            if (canSelectSlot) onSlotClick?.(position);
                            // Stop click propagation for drag select box
                            else e.stopPropagation();
                        }}
                        onMouseEnter={() => {
                            if (mode === 'create' || mode === 'edit') {
                                onSlotHover?.(position);
                            }
                        }}
                        onDragStart={(e: React.DragEvent) => {
                            e.dataTransfer.setData('application/json', JSON.stringify({ groupId: product.groupId, position, isBanner: false }));
                        }}
                        onDrop={(e: React.DragEvent) => {
                            e.preventDefault();
                            const draggedData = e.dataTransfer.getData('application/json');
                            const draggedProduct = JSON.parse(draggedData);
                            pinProductHandler(draggedProduct);
                        }}
                        onDragEnter={(e: React.DragEvent) => e.preventDefault()}
                        onDragOver={(e: React.DragEvent) => e.preventDefault()}
                        onDoubleClick={(e: React.MouseEvent<HTMLDivElement>) => {
                            e.stopPropagation();
                            isPinningEnabled && (mode !== 'create' && mode !== 'edit') && appDispatch(pinProductAction(PinType.PIN_BY_DOUBLE_CLICK, product, cursor));
                        }}
                    >
                        {
                            position === 0 && isPinningEnabled
                            && <Cursor
                                index={0}
                                className={cursor === 0 ? 'active' : ''}
                                onClick={() => appDispatch(setCursorAction(0))}
                                onDoubleClick={(e: React.MouseEvent<HTMLDivElement>) => e.stopPropagation()}
                            />
                        }
                        <ProductCard
                            title={product.name ?? ''}
                            media={{
                                title: product.name ?? '',
                                image: productImageUrl ?? ''
                            }}
                            isPinningEnabled={hasProductPinned && (isPinningEnabled || (mode === 'create' || mode === 'edit'))}
                            isHybridSearch={!!product?.knnMatch}
                            hasUnpinningRuleApplied={hasUnpinningRuleApplied}
                            productItems={[
                                {
                                    label: translations.campaignEditor!.productSKU,
                                    value: product.sku
                                },
                                ...(
                                    product.price ? [
                                        {
                                            label: translations.campaignEditor!.productPrice,
                                            value: product.price && Number(product.price).toLocaleString(locale, {
                                                style: 'currency',
                                                currency: selectedWebsite.currencyCode || 'USD'
                                            })
                                        }
                                    ] : []
                                )
                            ]}
                            action={
                                <Box>
                                    {hasProductPinned && (
                                        <ProductPinButton
                                            variant='contained'
                                            size='small'
                                            disableRipple
                                            isPinned={true}
                                            hasUnpinningRuleApplied={hasUnpinningRuleApplied}
                                        >
                                            {
                                                hasUnpinningRuleApplied ?
                                                    <Icons.CancelPushPinOutlinedIcon fontSize='small' />
                                                    : <Icons.PushPin fontSize='small' />
                                            }
                                        </ProductPinButton>
                                    )}
                                    <ProductLabel>
                                        {position + 1}
                                    </ProductLabel>
                                </Box>
                            }
                            actionOnHover={
                                isPinningEnabled
                                && <Box>
                                    {hasProductPinned ? (
                                        <ProductPinButton
                                            size='small'
                                            isPinned={true}
                                            disableRipple
                                            hasUnpinningRuleApplied={hasUnpinningRuleApplied}
                                            onClick={() => appDispatch(unpinProductAction(product))}
                                        >
                                            {
                                                hasUnpinningRuleApplied ?
                                                    <Icons.CancelPushPinOutlinedIcon fontSize='small' />
                                                    : <Icons.PushPin fontSize='small' />
                                            }
                                            &nbsp; {translations.campaignEditor!.productUnpin}
                                        </ProductPinButton>
                                    ) : (
                                        <Box>
                                            <ProductPinButton
                                                variant='contained'
                                                size='small'
                                                disableRipple
                                                isPinned={false}
                                                hasUnpinningRuleApplied={hasUnpinningRuleApplied}
                                            >
                                                {
                                                    hasUnpinningRuleApplied ?
                                                        <Icons.CancelPushPinOutlinedIcon fontSize='small' />
                                                        : <Icons.PushPin fontSize='small' />
                                                }
                                                &nbsp; {translations.campaignEditor!.productPin}
                                                <PinBox>
                                                    {pinButtons.map(({ label, type }) => (
                                                        <Button
                                                            key={type}
                                                            size='small'
                                                            variant='contained'
                                                            disableRipple
                                                            onClick={() => appDispatch(pinProductAction(type, product, position))}
                                                        >
                                                            {label}
                                                        </Button>
                                                    ))}
                                                </PinBox>
                                            </ProductPinButton>
                                        </Box>
                                    )}

                                    <ProductRemoveButton
                                        variant='text'
                                        size='small'
                                        onClick={() => appDispatch(removeProductAction(product))}
                                    >
                                        <Icons.RemoveCircleOutlineOutlined />
                                    </ProductRemoveButton>
                                </Box>
                            }>

                            <ApplicableProductBoosts
                                product={product}
                                isPinned={hasProductPinned}
                                boosts={[
                                    ...(
                                        slotPositionMap?.[position] !== undefined
                                            ? slots?.[slotPositionMap[position]]?.boosts ?? []
                                            : boosts ?? []
                                    ),
                                    {
                                        field: fieldSorts?.[0]?.fieldId,
                                        direction: fieldSorts?.[0]?.direction,
                                    },
                                ]}
                            />

                        </ProductCard>
                        {
                            isPinningEnabled
                            && <Cursor
                                className={cursor === position + 1 ? 'active' : ''}
                                onClick={() => appDispatch(setCursorAction(position + 1))}
                                onDoubleClick={(e: React.MouseEvent<HTMLDivElement>) => e.stopPropagation()}
                            />
                        }
                    </Grid>
                ) : (
                    <>
                        {/* Details are fetched up to tillPage * 100, so these placeholders always resolve */}
                        {position < tillPage * 100 && <ProductItemSkeleton />}
                    </>
                )}
            </>
        );
    };

export default ProductItem;
