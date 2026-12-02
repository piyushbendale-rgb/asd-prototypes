import React, { useMemo } from 'react';
import { Campaign, Content } from '@/models/Campaign';
import { RootState, useAppDispatch, useAppSelector } from '@/store';
import { slotVariationsColors } from '@/store/campaign-editor/slice';
import { useIndexRangeSelection } from '@/hooks/useIndexRangeSelection';
import { useInfiniteVirtualGrid } from '@/hooks/useInfiniteVirtualGrid';
import { updateSlotRangeAction } from '@/store/campaign-editor/slot-action';
import useSyncExternalWindowStore from '@/hooks/useSyncExternalWindowStore';
import GroupBorderOverlay from '@/components/ui/common/group-border-overlay/Index';
import Banners from '@/components/ui/pages/visual-merchandising/campaign-editor/products/Banners';
import CircularProgress from '@/components/ui/common/elements/feedback/Progress/CircularProgress';
import { setCurrentPageDataAction, setTillPageDataAction } from '@/store/campaign-editor/product-action';
import BannerItem from '@/components/ui/pages/visual-merchandising/campaign-editor/products/product-list/BannerItem';
import ProductItem from '@/components/ui/pages/visual-merchandising/campaign-editor/products/product-list/ProductItem';
import DragSelectBox from '@/components/ui/pages/visual-merchandising/campaign-editor/products/product-list/DragSelectBox';
import VirtualizationDebugger from '@/components/ui/pages/visual-merchandising/campaign-editor/products/product-list/VirtualizationDebugger';
import { ProductListBox, LeftBanners, SlotChip, SlotIndexBadge, LoadingIndicator, ProductListRow, ProductListContent, VirtualScrollContainer } from '@/components/ui/pages/visual-merchandising/campaign-editor/products/product-list/styles/Index.style';

const MIN_CARD_WIDTH = 295;
const GAP = 8;

const Products: React.FC<
    {
        productList: Array<string | Campaign['contents'][0]>;
        isPinningEnabled: boolean;
    }
> = (
    {
        productList,
        isPinningEnabled
    }
) => {
        const appDispatch = useAppDispatch();
        const searchProductList = useSyncExternalWindowStore('campaign-searchProductList');
        const searchProductDetailsMap = useSyncExternalWindowStore('campaign-searchProductDetailsMap');
        const {
            childCampaignEditorFormState,
            currentCampaignIndex,
            experimentLiveState,
            parentCampaignEditorState,
            previewBanner,
            slotSelectionState: { activeSlotIndex, mode },
            productListLoading,
            tillPage
        } = useAppSelector((state: RootState) => state.campaignEditorState);
        const currentCampaign = experimentLiveState !== 'EMPTY' ? childCampaignEditorFormState[currentCampaignIndex] : parentCampaignEditorState;
        const { contents } = currentCampaign;
        const slots = currentCampaign?.slots ?? [];
        const visibleSlots = (mode === 'create' || mode === 'edit')
            ? slots.filter((_, i) => i !== activeSlotIndex)
            : slots;

        const slotGroups = visibleSlots.map(s => s.positions);
        const slotColors = visibleSlots.map(s => slotVariationsColors[s.index]);

        const { handleClick, handleHover } = useIndexRangeSelection({
            isEnabled: (mode === 'create' || mode === 'edit'),
            onRangeStart: (startIndex) => appDispatch(updateSlotRangeAction(startIndex)),
            onRangeComplete: (startIndex, endIndex) => {
                appDispatch(updateSlotRangeAction(startIndex, endIndex));
            },
        });

        const isLeftBannerPresent = contents.some(item => item.placement === 'left');
        const flatItemsList = useMemo(() => {
            const list: Array<{
                type: 'product' | 'banner';
                key: string;
                index: number;
                product?: any;
                banner?: Content;
            }> = [];

            productList.forEach((item, index) => {
                if ((item as Content).placement) {
                    list.push({
                        type: 'banner',
                        key: `inline-banner-${index}`,
                        index,
                        banner: item as Content,
                    });
                } else {
                    list.push({
                        type: 'product',
                        key: item as string,
                        index,
                        product: searchProductDetailsMap?.[item as string],
                    });
                }
            });

            return list;
        }, [productList, searchProductDetailsMap]);

        const {
            containerRef: scrollContainerRef,
            virtualItems,
            totalSize,
            measureElement,
            columnsCount,
            dynamicCardWidth,
            chunkedRowsList,
            isScrolling,
        } = useInfiniteVirtualGrid<
            {
                type: 'product' | 'banner';
                key: string;
                index: number;
                product?: any;
                banner?: Content;
            }
        >(
            {
                items: flatItemsList,
                hasNextPage: searchProductList && tillPage < Math.ceil((searchProductList?.pagination?.totalResults || 0) / 100) || false,
                isLoading: productListLoading,
                setVisiblePage: (visiblePage) => appDispatch(setCurrentPageDataAction(visiblePage)),
                onLoadMore: () => appDispatch(setTillPageDataAction(tillPage + 1)),
                minCardWidth: MIN_CARD_WIDTH,
                gap: GAP,
                estimateItemSize: 370,
                estimateLoaderSize: 64,
            }
        );

        return (
            <>
                <ProductListBox>
                    <ProductListRow>
                        {previewBanner
                            && <LeftBanners previewBanner={isLeftBannerPresent}>
                                <Banners
                                    bannerType='left'
                                    banner={contents?.filter(content => content.placement === 'left')}
                                />
                            </LeftBanners>
                        }
                        <DragSelectBox
                            isEnabled={(mode === 'create' || mode === 'edit')}
                            slotColor={slotVariationsColors[slots?.[activeSlotIndex ?? 0]?.index]}
                        >
                            <ProductListContent>
                                <VirtualScrollContainer
                                    ref={scrollContainerRef}
                                    data-virtual-scroll='true'
                                    style={{ pointerEvents: isScrolling ? 'none' : 'auto' }}
                                >
                                    <div data-drag-overlay style={{
                                        height: `${totalSize}px`,
                                        width: '100%',
                                        position: 'relative',
                                        // Inject custom CSS variable
                                        '--dynamic-card-width': `${dynamicCardWidth}px`
                                    } as React.CSSProperties}>
                                        {(mode === null) && visibleSlots.length > 0
                                            && <GroupBorderOverlay
                                                groups={slotGroups}
                                                colors={slotColors}
                                                tooltips={visibleSlots.map((slot, i) => {
                                                    const color = slotColors[i];
                                                    return (
                                                        <SlotChip key={i} slotColor={color}>
                                                            <SlotIndexBadge slotColor={color}>
                                                                {slot.index + 1}
                                                            </SlotIndexBadge>
                                                            {slot.label}
                                                        </SlotChip>
                                                    );
                                                })}
                                            />
                                        }

                                        {virtualItems.map((virtualRow) => {
                                            // Loader row: rendered as the last virtual item when more pages exist
                                            const isLoaderRow = virtualRow.index >= chunkedRowsList.length;

                                            if (isLoaderRow) {
                                                return (
                                                    <div
                                                        key="loader-row"
                                                        data-index={virtualRow.index}
                                                        ref={measureElement}
                                                        style={{
                                                            position: 'absolute',
                                                            top: 0,
                                                            left: 0,
                                                            width: '100%',
                                                            display: 'flex',
                                                            justifyContent: 'center',
                                                            alignItems: 'stretch',
                                                            paddingBottom: '16px',
                                                            transform: `translateY(${virtualRow.start}px)`,
                                                            minHeight: `${virtualRow.size}px`,
                                                        }}
                                                    >
                                                        <LoadingIndicator loading={productListLoading}>
                                                            {productListLoading && <CircularProgress size='32px' />}
                                                        </LoadingIndicator>
                                                    </div>
                                                );
                                            }

                                            const rowItems = chunkedRowsList[virtualRow.index] || [];

                                            return (
                                                <div
                                                    key={virtualRow.key}
                                                    data-index={virtualRow.index}
                                                    ref={measureElement}
                                                    style={{
                                                        position: 'absolute',
                                                        top: 0,
                                                        left: 0,
                                                        width: '100%',
                                                        display: 'flex',
                                                        justifyContent: 'flex-start',
                                                        alignItems: 'stretch',
                                                        paddingBottom: '16px',
                                                        transform: `translateY(${virtualRow.start}px)`,
                                                        gap: `${GAP}px`,
                                                    }}
                                                >
                                                    {rowItems.map((item) => (
                                                        <div
                                                            key={item.key}
                                                            style={{
                                                                flexShrink: 0,
                                                                scrollMarginTop: '16px',
                                                                display: 'flex',
                                                                height: 'auto',
                                                                width: 'var(--dynamic-card-width)',
                                                            }}
                                                        >
                                                            {item.type === 'banner'
                                                                ? (
                                                                    <BannerItem
                                                                        position={item.index}
                                                                        banner={item.banner!}
                                                                        isPinningEnabled={isPinningEnabled}
                                                                        onSlotClick={handleClick}
                                                                        onSlotHover={handleHover}
                                                                    />
                                                                )
                                                                : (
                                                                    <ProductItem
                                                                        position={item.index}
                                                                        product={item.product}
                                                                        isPinningEnabled={isPinningEnabled}
                                                                        onSlotClick={handleClick}
                                                                        onSlotHover={handleHover}
                                                                    />
                                                                )}
                                                        </div>
                                                    ))}
                                                </div>
                                            );
                                        })}
                                    </div>
                                </VirtualScrollContainer>
                            </ProductListContent>
                        </DragSelectBox>
                    </ProductListRow>
                </ProductListBox>
                <VirtualizationDebugger
                    renderedRows={virtualItems.length}
                    columnsCount={columnsCount}
                    totalProducts={flatItemsList.length}
                />
            </>
        );
    };

export default Products;
