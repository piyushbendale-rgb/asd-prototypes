import React from 'react';
import { Product } from '@/models/PreviewProducts';
import { useTranslation, useAppSelector, RootState } from '@/store';
import useSyncExternalWindowStore from '@/hooks/useSyncExternalWindowStore';
import { ProductSection } from '@/components/ui/common/preview-card/ProductSection';
import { ApplicableProductBoosts } from '@/components/ui/pages/search-preview/page-content/product-list-section/ApplicableProductBoosts';

const HardSorts: React.FC<
    {
        product: Product;
    }
> = (
    {
        product
    }
) => {

        const { translations } = useTranslation();
        const boostMatchesMap = useSyncExternalWindowStore('preview-hardSortMatchesMap');
        const { previewProducts: { debug, merchandising } } = useAppSelector((state: RootState) => state.searchPreviewState);

        const slotIndex = merchandising?.productSlotMap?.[product.groupId];
        const matchedSlot = slotIndex !== undefined
            ? debug?.explain?.slots?.find(s => s.index === slotIndex)
            : undefined;

        const sortsSource = matchedSlot?.sorts ?? debug?.explain?.sorts;
        const hardSorts = sortsSource?.find(s => s.phase === 'pre-sort')?.sorts ?? [];

        return (
            <>
                {hardSorts.length > 0 &&
                    <ProductSection
                        title={translations.searchPreview!.hardSortsLabel}
                    >
                        <ApplicableProductBoosts
                            product={product}
                            boosts={hardSorts}
                            boostMatchesMap={boostMatchesMap}
                        />
                    </ProductSection>
                }
            </>
        );
    };

export default HardSorts;
