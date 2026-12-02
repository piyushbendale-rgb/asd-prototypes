// PROTOTYPE: new — live preview for Upsell boost: the five similar products for an example product,
// re-ranked when the switch changes (cards slide to their new place).
import React, { useRef } from 'react';
import ArrowUpward from '@mui/icons-material/ArrowUpward';
import { useTranslation } from '@/store';
import { useFlip } from '@/components/ui/pages/personalization-settings/similarity-settings/useFlip';
import { formatPrice, rankSimilar, viewedProduct } from '@/components/ui/pages/personalization-settings/similarity-settings/preview-data';
import {
    Price, PreviewHeading, ProductName, ProductTile, Rank, RankCard, Strip, Tag
} from '@/components/ui/pages/personalization-settings/similarity-settings/styles/Preview.style';

const UpsellPreview: React.FC<{ upsell: boolean }> = ({ upsell }) => {
    const { translations } = useTranslation();
    const t = translations.personalizationSimilaritySettings!;
    const stripRef = useRef<HTMLDivElement>(null);
    const products = rankSimilar({ upsell, ignoredCategoryIds: [], includePromotionalMatches: false });
    useFlip(stripRef, products.map((p) => p.id).join());

    return (
        <>
            <PreviewHeading>
                <ProductTile viewed small aria-hidden='true'><b>{viewedProduct.initial}</b></ProductTile>
                <span>{t.previewSimilarTo} <b>{viewedProduct.name}</b> · {formatPrice(viewedProduct.price)}</span>
            </PreviewHeading>
            <Strip ref={stripRef} role='list' aria-label={t.upsellPreviewLabel} data-automationtestid='similarity-settings-upsell-preview'>
                {products.map((product, index) => (
                    <RankCard key={product.id} data-pid={product.id} boosted={product.boosted} role='listitem'>
                        <Rank>#{index + 1}</Rank>
                        <ProductTile aria-hidden='true'><b>{product.initial}</b></ProductTile>
                        <ProductName>{product.name}</ProductName>
                        <Price>{formatPrice(product.price)}</Price>
                        {product.boosted &&
                            <Tag kind='up'><ArrowUpward />+{formatPrice(product.price - viewedProduct.price)}</Tag>}
                        {product.muchPricier && <Tag kind='muted'>{t.previewMuchPricier}</Tag>}
                    </RankCard>
                ))}
            </Strip>
        </>
    );
};

export default UpsellPreview;
