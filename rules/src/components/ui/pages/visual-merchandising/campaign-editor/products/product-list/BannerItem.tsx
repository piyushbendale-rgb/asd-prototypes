import React from 'react';
import { PinType } from '@/enums/pinning';
import { Campaign } from '@/models/Campaign';
import Grid from '@/components/ui/common/elements/layout/Grid';
import { RootState, useAppDispatch, useAppSelector } from '@/store';
import { slotVariationsColors } from '@/store/campaign-editor/slice';
import useSyncExternalWindowStore from '@/hooks/useSyncExternalWindowStore';
import { Cursor } from '@/components/ui/pages/visual-merchandising/campaign-editor/styles/Cursor.style';
import MediaRender from '@/components/ui/pages/visual-merchandising/campaign-editor/products/MediaRender';
import { useIsHighlighted } from '@/components/ui/pages/visual-merchandising/campaign-editor/products/useIsHighlighted';
import { pinProductAction, setCursorAction, setDraggableBannerPositionAction } from '@/store/campaign-editor/enhance-pin-product-action';

const BannerItem: React.FC<
    {
        position: number;
        banner: Campaign['contents'][0];
        isPinningEnabled: boolean;
        onSlotClick?: (_index: number) => void;
        onSlotHover?: (_index: number) => void;
    }
> = (
    {
        position,
        banner,
        isPinningEnabled,
        onSlotClick,
        onSlotHover,
    }
) => {

        const appDispatch = useAppDispatch();
        const {
            childCampaignEditorFormState,
            currentCampaignIndex,
            experimentLiveState,
            parentCampaignEditorState,
            slotSelectionState: { mode, activeSlotIndex }
        } = useAppSelector((state: RootState) => state.campaignEditorState);
        const currentCampaign = experimentLiveState !== 'EMPTY' ? childCampaignEditorFormState[currentCampaignIndex] : parentCampaignEditorState;
        const { slots = [], slotPositionMap = {}, } = currentCampaign ?? {};

        const isHighlighted = useIsHighlighted(position);
        const searchProductDetailsMap = useSyncExternalWindowStore('campaign-searchProductDetailsMap');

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

        return (
            <Grid
                item
                xs={'auto'}
                key={`inline-banner-${position}`}
                data-item-index={position}
                draggable={isPinningEnabled}
                sx={{
                    '&&': {
                        width: '100%',
                    },
                    display: 'flex', cursor: (mode === 'create' || mode === 'edit') ? 'pointer' : (isPinningEnabled ? 'move' : 'default'), position: 'relative',

                    ...((isHighlighted) && {
                        '> div': {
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
                }}
                onDragStart={(e: React.DragEvent) => {
                    e.dataTransfer.setData('application/json', JSON.stringify({ banner: banner, position, isBanner: true }));
                }}
                onDrop={(e: React.DragEvent) => {
                    e.preventDefault();
                    const draggedData = e.dataTransfer.getData('application/json');
                    const draggedProduct = JSON.parse(draggedData);
                    pinProductHandler(draggedProduct);
                }}
                onDragEnter={(e: React.DragEvent) => e.preventDefault()}
                onDragOver={(e: React.DragEvent) => e.preventDefault()}
                onMouseEnter={() => {
                    if (mode === 'create' || mode === 'edit') {
                        onSlotHover?.(position);
                    }
                }}
                onClick={(e: React.MouseEvent<HTMLDivElement>) => {
                    if (mode === 'create' || mode === 'edit') {
                        const canSelectSlot = slotPositionMap?.[position] === undefined || slotPositionMap?.[position] === activeSlotIndex;
                        if (canSelectSlot) onSlotClick?.(position); //TODO: Here now both positions are same change that
                        else e.stopPropagation();
                    }
                }}
            >
                {
                    position === 0 && isPinningEnabled
                    && <Cursor
                        index={0}
                        className={currentCampaign.cursor === 0 ? 'active' : ''}
                        onClick={() => appDispatch(setCursorAction(0))}
                        onDoubleClick={(e: React.MouseEvent<HTMLDivElement>) => e.stopPropagation()}
                    />
                }
                <MediaRender
                    position={position}
                    index={banner.index || 0}
                    banner={banner}
                    isPinningEnabled={isPinningEnabled}
                />
                {
                    isPinningEnabled
                    && <Cursor
                        className={currentCampaign.cursor === position + 1 ? 'active' : ''}
                        onClick={() => appDispatch(setCursorAction(position + 1))}
                        onDoubleClick={(e: React.MouseEvent<HTMLDivElement>) => e.stopPropagation()}
                    />
                }
            </Grid>
        );
    };

export default BannerItem;
