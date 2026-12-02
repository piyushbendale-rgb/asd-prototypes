import React from 'react';
import { Product } from '@/models/PreviewProducts';
import Icons from '@/components/ui/common/elements/Icons';
import { useTranslation, useAppSelector, RootState } from '@/store';
import Tooltip from '@/components/ui/common/elements/data-display/Tooltip';
import useSyncExternalWindowStore from '@/hooks/useSyncExternalWindowStore';
import { ProductSection } from '@/components/ui/common/preview-card/ProductSection';
import { ApplicableProductBoosts } from '@/components/ui/pages/search-preview/page-content/product-list-section/ApplicableProductBoosts';

const Boosts: React.FC<
    {
        product: Product;
    }
> = (
    {
        product
    }
) => {

        const { translations } = useTranslation();
        const { previewProducts: { debug, merchandising } } = useAppSelector((state: RootState) => state.searchPreviewState);
        const boostMatchesMap = useSyncExternalWindowStore('preview-boostMatchesMap');
        const slotIndex = merchandising?.productSlotMap?.[product.groupId];
        const matchedSlot = slotIndex !== undefined
            ? debug?.explain?.slots?.find(s => s.index === slotIndex)
            : undefined;

        const sortsSource = matchedSlot?.sorts ?? debug?.explain?.sorts;
        const boosts = sortsSource?.find(s => s.phase === 'post-sort')?.sorts ?? [];

        return (
            <>
                {boosts.length > 0 &&
                    <ProductSection
                        title={translations.searchPreview!.boostsLabel}
                        additionaldata={
                            merchandising?.elevated?.includes(product.groupId)
                            && <Tooltip title={translations.searchPreview!.boostProductTooltip} placement='top'>
                                <Icons.ErrorOutlineOutlined sx={{ fontSize: '15px', mx: '4px' }} />
                            </Tooltip>
                        }
                    >
                        <ApplicableProductBoosts
                            product={product}
                            boosts={boosts}
                            boostMatchesMap={boostMatchesMap}
                        />
                    </ProductSection >
                }
            </>
        );
    };

export default Boosts;
