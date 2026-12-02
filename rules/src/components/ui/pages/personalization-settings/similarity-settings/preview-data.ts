// PROTOTYPE: new — the example product and its similar products behind the Similarity Settings previews
// (reference: similarity-settings-shopper.html). In production these would come from the generator's
// output for a real product; here they are fixed so the previews react to the page's two settings.

export type PreviewProduct = {
    id: string;
    initial: string;
    name: string;
    price: number;
    similarity: number;
    // Set when the product only matches through a shared promotional category (a category ID).
    matchedVia?: string;
};

export const viewedProduct = {
    initial: 'L',
    name: 'Women’s High-Waisted Seamless Leggings',
    price: 40,
    // Category IDs in fixtures/categories; the 9xxxx ones are promotional.
    categoryIds: ['10001', '10014', '10027', '90001', '90003', '90004'],
};

const candidates: Array<PreviewProduct> = [
    { id: 'a', initial: 'S', name: 'Seamless Sculpt Leggings', price: 38, similarity: 0.92 },
    { id: 'b', initial: 'R', name: 'Ribbed Seamless Leggings', price: 44, similarity: 0.90 },
    { id: 'c', initial: 'F', name: 'Flare Yoga Pants', price: 36, similarity: 0.88 },
    { id: 'd', initial: 'P', name: 'Premium Contour Leggings', price: 48, similarity: 0.86 },
    { id: 'e', initial: 'D', name: 'Designer Leather-Look Leggings', price: 120, similarity: 0.84 },
    { id: 'f', initial: 'T', name: 'Thermal Running Tights', price: 34, similarity: 0.80 },
    { id: 'x1', initial: 'M', name: 'Men’s Swim Shorts', price: 25, similarity: 0.91, matchedVia: '90001' },
    { id: 'x2', initial: 'C', name: 'Fig & Cedar Candle Gift Set', price: 42, similarity: 0.89, matchedVia: '90003' },
    { id: 'x3', initial: 'G', name: 'Gift Card £50', price: 50, similarity: 0.87, matchedVia: '90004' },
];

// Upsell boost lifts products up to 30% pricier than the viewed one; much pricier ones keep their place.
export const UPSELL_MAX_RATIO = 1.3;
const UPSELL_LIFT = 0.1;

export type RankedProduct = PreviewProduct & { boosted: boolean; muchPricier: boolean };

export const rankSimilar = (
    { upsell, ignoredCategoryIds, includePromotionalMatches }:
        { upsell: boolean; ignoredCategoryIds: Array<string>; includePromotionalMatches: boolean }
): Array<RankedProduct> => candidates
    .filter((p) => !p.matchedVia || (includePromotionalMatches && !ignoredCategoryIds.includes(p.matchedVia)))
    .map((p) => {
        const boosted = upsell && p.price > viewedProduct.price && p.price <= viewedProduct.price * UPSELL_MAX_RATIO;
        const muchPricier = upsell && p.price > viewedProduct.price * UPSELL_MAX_RATIO;
        return { ...p, boosted, muchPricier, score: p.similarity + (boosted ? UPSELL_LIFT : 0) };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 5);

export const formatPrice = (value: number) => `£${value}`;
