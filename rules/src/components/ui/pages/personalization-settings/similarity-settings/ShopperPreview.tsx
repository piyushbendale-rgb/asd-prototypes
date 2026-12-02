// PROTOTYPE: new — "shopper view" preview for Ignored categories: the similar products shoppers see for an
// example product. Products that only match through a shared promotional category are flagged, with a
// button that ignores that category (and an undo chip to count it again).
import React, { useRef } from 'react';
import Close from '@mui/icons-material/Close';
import Check from '@mui/icons-material/Check';
import WarningAmberRounded from '@mui/icons-material/WarningAmberRounded';
import Button from '@/components/ui/common/elements/input/Button/Index';
import { useTranslation } from '@/store';
import { PersonalizationCategories } from '@/models/PersonalizationCategories';
import { useFlip } from '@/components/ui/pages/personalization-settings/similarity-settings/useFlip';
import { formatPrice, rankSimilar, viewedProduct } from '@/components/ui/pages/personalization-settings/similarity-settings/preview-data';
import {
    GoodMatch, Price, PreviewHeading, ProductName, ProductTile, ShopperBody, ShopperCard, ShopperFooter, Strip, Tally,
    UndoChip, UndoList, Why
} from '@/components/ui/pages/personalization-settings/similarity-settings/styles/Preview.style';

const PROMOTIONAL_PREFIX = '9';

const ShopperPreview: React.FC<{
    categories: Array<PersonalizationCategories>;
    ignoredIds: Array<string>;
    disabled: boolean;
    onToggleCategory: (_categoryId: string, _ignore: boolean) => void;
}> = ({ categories, ignoredIds, disabled, onToggleCategory }) => {
    const { translations } = useTranslation();
    const t = translations.personalizationSimilaritySettings!;
    const stripRef = useRef<HTMLDivElement>(null);
    const products = rankSimilar({ upsell: false, ignoredCategoryIds: ignoredIds, includePromotionalMatches: true });
    useFlip(stripRef, products.map((p) => p.id).join());

    const categoryName = (id: string) => categories.find((c) => c.categoryId === id)?.displayName ?? id;
    const badCount = products.filter((p) => p.matchedVia).length;
    const ignoredPromotions = viewedProduct.categoryIds.filter((id) => id.startsWith(PROMOTIONAL_PREFIX) && ignoredIds.includes(id));

    return (
        <>
            <PreviewHeading>
                <ProductTile viewed small aria-hidden='true'><b>{viewedProduct.initial}</b></ProductTile>
                <span>{t.previewShoppersViewing} <b>{viewedProduct.name}</b> {t.previewShoppersSee}</span>
            </PreviewHeading>
            <Strip ref={stripRef} role='list' aria-label={t.shopperPreviewLabel} data-automationtestid='similarity-settings-shopper-preview'>
                {products.map((product) => {
                    const via = product.matchedVia;
                    return (
                        <ShopperCard key={product.id} data-pid={product.id} bad={Boolean(via)} role='listitem'>
                            {via &&
                                <Why>
                                    <WarningAmberRounded aria-hidden='true' />
                                    <span>{t.previewOnlyBecause} <b>{categoryName(via)}</b></span>
                                </Why>
                            }
                            <ShopperBody>
                                <ProductTile aria-hidden='true'><b>{product.initial}</b></ProductTile>
                                <ProductName>{product.name}</ProductName>
                                <Price>{formatPrice(product.price)}</Price>
                                {via
                                    ? <Button
                                        size='small'
                                        color='error'
                                        variant='outlined'
                                        disabled={disabled}
                                        data-automationtestid={`similarity-settings-preview-ignore-${via}`}
                                        onClick={() => onToggleCategory(via, true)}
                                    >
                                        {t.previewIgnoreCategory.replace('__category__', categoryName(via))}
                                    </Button>
                                    : <GoodMatch><Check aria-hidden='true' />{t.previewGoodMatch}</GoodMatch>
                                }
                            </ShopperBody>
                        </ShopperCard>
                    );
                })}
            </Strip>
            <ShopperFooter aria-live='polite'>
                <Tally bad={badCount > 0}>
                    {badCount > 0 ? <WarningAmberRounded aria-hidden='true' /> : <Check aria-hidden='true' />}
                    {badCount > 0
                        ? t.previewTallyBad.replace('__count__', String(badCount)).replace('__total__', String(products.length))
                        : t.previewTallyGood.replace('__total__', String(products.length))}
                </Tally>
                {ignoredPromotions.length > 0 &&
                    <UndoList>
                        {t.previewIgnoredLabel}
                        {ignoredPromotions.map((id) => (
                            <UndoChip
                                key={id}
                                type='button'
                                disabled={disabled}
                                aria-label={t.previewCountAgain.replace('__category__', categoryName(id))}
                                data-automationtestid={`similarity-settings-preview-undo-${id}`}
                                onClick={() => onToggleCategory(id, false)}
                            >
                                <span>{categoryName(id)}</span><Close aria-hidden='true' />
                            </UndoChip>
                        ))}
                    </UndoList>
                }
            </ShopperFooter>
        </>
    );
};

export default ShopperPreview;
