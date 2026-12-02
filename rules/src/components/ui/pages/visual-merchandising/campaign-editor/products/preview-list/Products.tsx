import useObserver from '@/hooks/useObserver';
import { Product } from '@/models/SearchProducts';
import React, { useCallback, useRef } from 'react';
import { Campaign, Content } from '@/models/Campaign';
import { RootState, useAppDispatch, useAppSelector } from '@/store';
import { slotVariationsColors } from '@/store/campaign-editor/slice';
import useSyncExternalWindowStore from '@/hooks/useSyncExternalWindowStore';
import GroupBorderOverlay from '@/components/ui/common/group-border-overlay/Index';
import { fetchPreviewProductListAction } from '@/store/campaign-editor/product-action';
import Banners from '@/components/ui/pages/visual-merchandising/campaign-editor/products/Banners';
import CircularProgress from '@/components/ui/common/elements/feedback/Progress/CircularProgress';
import BannerItem from '@/components/ui/pages/visual-merchandising/campaign-editor/products/preview-list/BannerItem';
import ProductItem from '@/components/ui/pages/visual-merchandising/campaign-editor/products/preview-list/ProductItem';
import { ProductListBox, ProductGrid, LeftBanners, SlotChip, SlotIndexBadge, LoadingIndicator } from '@/components/ui/pages/visual-merchandising/campaign-editor/products/preview-list/styles/Index.style';

const Products: React.FC<
    {
        productList: Array<Product | Content>;
    }
> = (
    {
        productList = [],
    }
) => {
        const appDispatch = useAppDispatch();
        const {
            childCampaignEditorFormState,
            currentCampaignIndex,
            experimentLiveState,
            parentCampaignEditorState,
            previewBanner,
            slotSelectionState: { activeSlotIndex, mode },
        } = useAppSelector((state: RootState) => state.campaignEditorState);
        const currentCampaign = experimentLiveState !== 'EMPTY' ? childCampaignEditorFormState[currentCampaignIndex] : parentCampaignEditorState;
        const slots = currentCampaign?.slots ?? [];
        // Hide the active slot's border while the user is still selecting its positions.
        const visibleSlots = (mode === 'create' || mode === 'edit')
            ? slots.filter((_, i) => i !== activeSlotIndex)
            : slots;

        const slotGroups = visibleSlots.map(s => s.positions);
        const slotColors = visibleSlots.map(s => slotVariationsColors[s.index]);

        const observerRef = useRef<HTMLDivElement>(null);
        // Stable identity: useObserver keys its effect on this callback, so a new reference each render
        // would tear down and recreate the IntersectionObserver (and cancel any pending debounced fetch).
        const fetchNextPreviewPage = useCallback(() => appDispatch(fetchPreviewProductListAction()), [appDispatch]);
        useObserver(observerRef, fetchNextPreviewPage);
        const previewProductList = useSyncExternalWindowStore('campaign-previewProductList');

        const isLeftBannerPresent = currentCampaign.contents.some(item => item.placement === 'left');

        return (
            <>
                <ProductListBox>
                    {previewBanner
                        && <LeftBanners previewBanner={isLeftBannerPresent}>
                            <Banners
                                bannerType='left'
                                banner={currentCampaign.contents?.filter(content => content.placement === 'left')}
                            />
                        </LeftBanners>
                    }
                    <ProductGrid container isLeftBannerPresent={isLeftBannerPresent && previewBanner}>
                        {/* Slotted Border */}
                        {(mode === null) && slots.length > 0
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
                        {
                            (() => {
                                const finalList = [];
                                let index = 0;

                                while (index < productList.length) {
                                    if ((productList[index] as Content)?.placement === 'inline') {
                                        finalList.push(
                                            <BannerItem
                                                position={index}
                                                banner={productList[index] as Campaign['contents'][0]}
                                            />
                                        );
                                    }
                                    else {
                                        finalList.push(
                                            <ProductItem
                                                position={index}
                                                product={productList[index] as Product}
                                            />);
                                    }
                                    index++;
                                }
                                return finalList;
                            })()
                        }
                    </ProductGrid>
                </ProductListBox>
                {(previewProductList?.pagination?.currentPage || 0) < (previewProductList?.pagination?.totalPages || 0) && (
                    <LoadingIndicator
                        ref={observerRef}
                        sx={{ my: '75px' }}
                        loading={true}
                    >
                        <CircularProgress size='32px' />
                    </LoadingIndicator>
                )}
            </>
        );
    };

export default Products;
