import { useMemo } from 'react';
import Box from '@/components/ui/common/elements/layout/Box';
import { CampaignTriggerType } from '@/enums/campaign-editor';
import { RootState, useAppSelector, useTranslation } from '@/store';
import useSyncExternalWindowStore from '@/hooks/useSyncExternalWindowStore';
import Banners from '@/components/ui/pages/visual-merchandising/campaign-editor/products/Banners';
import { computePreviewProductListWithInlineBanners } from '@/store/campaign-editor/helper-action';
import ProductList from '@/components/ui/pages/visual-merchandising/campaign-editor/products/preview-list/Products';
import EmptyProductPage from '@/components/ui/pages/visual-merchandising/campaign-editor/products/EmptyProductPage';

const List = () => {
    const { translations } = useTranslation();
    const previewProductList = useSyncExternalWindowStore('campaign-previewProductList');
    const {
        childCampaignEditorFormState,
        currentCampaignIndex,
        experimentLiveState,
        parentCampaignEditorState,
        previewBanner,
    } = useAppSelector((state: RootState) => state.campaignEditorState);
    const currentCampaign = experimentLiveState !== 'EMPTY' ? childCampaignEditorFormState[currentCampaignIndex] : parentCampaignEditorState;
    const { contents } = currentCampaign;

    // disallow manually moving products if multiple triggers and a filter trigger is present
    const previewProductListWithInlineBanners = useMemo(() =>
        previewProductList && computePreviewProductListWithInlineBanners(contents, previewProductList),
        [contents, previewProductList]
    );

    return (
        <Box sx={{ p: '16px 24px', overflowX: 'scroll' }}>
            {parentCampaignEditorState.triggers.some(t => t?.data?.queries?.[0]?.type === 'contains')
                ? <EmptyProductPage
                    title={translations.campaignEditor!.queryContainsProductTitle}
                    subtitle={translations.campaignEditor!.queryContainsProductDescription}
                    icon={'SearchOff'}
                />
                : previewProductListWithInlineBanners?.length === 0
                    && (
                        parentCampaignEditorState.triggerType === CampaignTriggerType.MIXED
                        || parentCampaignEditorState.triggerType === CampaignTriggerType.SEARCH
                    )
                    ? <EmptyProductPage
                        title={translations.campaignEditor!.emptySearchProductTitle}
                        subtitle={translations.campaignEditor!.emptySearchProductDescription}
                        icon={'SearchOff'}
                    />
                    : previewProductListWithInlineBanners?.length === 0
                        ? <EmptyProductPage
                            title={translations.campaignEditor!.emptyProductTitle}
                            subtitle={translations.campaignEditor!.emptyProductDescription}
                            icon={'StorefrontOutlined'}
                        />
                        : <>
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
                            <ProductList
                                productList={previewProductListWithInlineBanners || []}
                            />
                        </>
            }
        </Box>
    );
};

export default List;
