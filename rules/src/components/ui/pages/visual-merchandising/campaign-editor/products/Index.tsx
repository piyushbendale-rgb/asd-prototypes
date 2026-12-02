import { RootState, useAppSelector } from '@/store';
import { CampaignTriggerType } from '@/enums/campaign-editor';
import PageSkeleton, { skeletonType } from '@/components/ui/common/loader/page-skeleton/Index';
import Menubar from '@/components/ui/pages/visual-merchandising/campaign-editor/products/menu-bar/Index';
import ProductList from '@/components/ui/pages/visual-merchandising/campaign-editor/products/product-list/Index';
import { Container } from '@/components/ui/pages/visual-merchandising/campaign-editor/products/styles/Index.style';
import PreviewProductList from '@/components/ui/pages/visual-merchandising/campaign-editor/products/preview-list/Index';

const Products = () => {
    const { searchProductListLoading, previewProductListLoading } = useAppSelector((state: RootState) => state.campaignSearchProductsState);
    const {
        previewCampaign,
        contentDrawerOpen,
        experimentLiveState,
        currentCampaignIndex,
        parentCampaignEditorState,
        slotSelectionState
    } = useAppSelector((state: RootState) => state.campaignEditorState);

    // Allow pinning only for these trigger types
    // These represent the types of triggers where pinning is applicable.
    const isSupportedTriggerType = [
        CampaignTriggerType.LANDING,
        CampaignTriggerType.SEARCH,
        CampaignTriggerType.FILTER,
        CampaignTriggerType.MIXED
    ].includes(parentCampaignEditorState.triggerType as CampaignTriggerType);

    // Allow pinning only when the experiment is not in a "live" state
    // This check ensures that pinning is disabled for experiments that are already live or expired.
    const isExperimentNotLive = ['UNSAVED', 'EMPTY', 'DRAFT'].includes(experimentLiveState);

    /* Allow pinning only when there's either:
    * - a single page trigger
    * - or no filters applied at all
    * This implies a simpler context where pinning makes sense.
    */
    const hasSinglePageOrNoFilters = (
        parentCampaignEditorState.triggers.length === 1 ||
        parentCampaignEditorState.triggers.flatMap(trigger => trigger.data.filters).length === 0
    );

    // Allow pinning only if:
    // - there's no experiment (i.e., no child campaigns yet)
    // - or this is not the control variation (i.e., index is not 0)
    // If there *is* an experiment and this is the control (index 0), then pinning is disallowed.
    const isNotControlVariation = (
        experimentLiveState === 'EMPTY' ||
        currentCampaignIndex !== 0
    );

    const isSlotSelectionActive = slotSelectionState.mode === 'create' || slotSelectionState.mode === 'edit';

    // Final pinning flag: true only if *all* conditions are met
    const isPinningEnabled = (
        isSupportedTriggerType
        && isExperimentNotLive
        && hasSinglePageOrNoFilters
        && isNotControlVariation
        && !previewCampaign
        && !isSlotSelectionActive
    );

    return (
        <Container contentDrawerOpen={contentDrawerOpen}>
            <PageSkeleton loading={searchProductListLoading || previewProductListLoading} type={skeletonType.PRODUCT_LIST_EXPERIMENT_SKELETON}>
                <Menubar
                    isPinningEnabled={isPinningEnabled}
                />
                {previewCampaign
                    ? <PreviewProductList />
                    : <ProductList isPinningEnabled={isPinningEnabled} />
                }
            </PageSkeleton>
        </Container>
    );
};

export default Products;
