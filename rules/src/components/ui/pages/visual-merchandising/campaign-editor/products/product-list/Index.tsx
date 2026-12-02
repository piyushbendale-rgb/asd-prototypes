import React, { useEffect, useMemo } from 'react';
import Box from '@/components/ui/common/elements/layout/Box';
import { CampaignTriggerType } from '@/enums/campaign-editor';
import { RootState, useAppSelector, useTranslation, useAppDispatch } from '@/store';
import { setCursorAction } from '@/store/campaign-editor/enhance-pin-product-action';
import { computeProductListWithInlineBanners } from '@/store/campaign-editor/product-action';
import Banners from '@/components/ui/pages/visual-merchandising/campaign-editor/products/Banners';
import ProductList from '@/components/ui/pages/visual-merchandising/campaign-editor/products/product-list/Products';
import EmptyProductPage from '@/components/ui/pages/visual-merchandising/campaign-editor/products/EmptyProductPage';

const List: React.FC<
    {
        isPinningEnabled: boolean;
    }
> = (
    {
        isPinningEnabled,
    }
) => {

        const appDispatch = useAppDispatch();
        const { translations } = useTranslation();
        const { searchProductIds } = useAppSelector((state: RootState) => state.campaignSearchProductsState);
        const {
            childCampaignEditorFormState,
            currentCampaignIndex,
            experimentLiveState,
            parentCampaignEditorState,
            previewBanner,
            tillPage
        } = useAppSelector((state: RootState) => state.campaignEditorState);
        const currentCampaign = experimentLiveState !== 'EMPTY' ? childCampaignEditorFormState[currentCampaignIndex] : parentCampaignEditorState;
        const { cursor, addedProductIdsToSlotIndexMap, addedProducts, removedProductIdsMap, contents } = currentCampaign;

        const productList = useMemo(() =>
            computeProductListWithInlineBanners(tillPage, searchProductIds, addedProducts, addedProductIdsToSlotIndexMap, removedProductIdsMap, contents),
            // eslint-disable-next-line react-hooks/exhaustive-deps
            [searchProductIds, addedProducts, removedProductIdsMap, contents]
        );

        useEffect(() => {
            appDispatch(setCursorAction(Math.min(cursor, productList.length)));
            // eslint-disable-next-line react-hooks/exhaustive-deps
        }, [productList.length]);

        return (
            <Box sx={{ p: '16px 24px', display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0, overflow: 'hidden' }}>
                {
                    previewBanner
                    && <>
                        <Banners
                            bannerType='primary'
                            banner={contents?.filter(content => content.placement === 'header')}
                        />
                        <Banners
                            bannerType='secondary'
                            banner={contents?.filter(content => content.placement === 'banner')}
                        />
                        <Banners
                            bannerType='footer'
                            banner={contents?.filter(content => content.placement === 'footer')}
                        />
                    </>
                }
                {parentCampaignEditorState.triggers.some(t => t?.data?.queries?.[0]?.type === 'contains')
                    ? <EmptyProductPage
                        title={translations.campaignEditor!.queryContainsProductTitle}
                        subtitle={translations.campaignEditor!.queryContainsProductDescription}
                        icon={'SearchOff'}
                    />
                    : productList?.length === 0
                        && (
                            parentCampaignEditorState.triggerType === CampaignTriggerType.MIXED
                            || parentCampaignEditorState.triggerType === CampaignTriggerType.SEARCH
                        )
                        ? <EmptyProductPage
                            title={translations.campaignEditor!.emptySearchProductTitle}
                            subtitle={translations.campaignEditor!.emptySearchProductDescription}
                            icon={'SearchOff'}
                        />
                        : productList?.length === 0
                            ? <EmptyProductPage
                                title={translations.campaignEditor!.emptyProductTitle}
                                subtitle={translations.campaignEditor!.emptyProductDescription}
                                icon={'StorefrontOutlined'}
                            />
                            : <>
                                <ProductList
                                    productList={productList}
                                    isPinningEnabled={isPinningEnabled}
                                />
                            </>
                }
            </Box>
        );
    };

export default List;
