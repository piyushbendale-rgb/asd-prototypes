// PROTOTYPE: new — sample products behind the Generator Settings previews (reference:
// generator-settings-split.html). In production these would come from the generator's output for a real
// product; here they are fixed so the previews react to the form's values.

export const exampleProduct = {
    initial: 'L',
    name: 'Seamless Leggings',
    categories: ['Leggings', 'Yoga'],
    brand: 'Aerflex',
};

// Products bought together with the example: [initial, name, likelihood %, shoppers in common].
export const boughtTogether: Array<{ initial: string; name: string; likelihood: number; shoppers: number }> = [
    { initial: 'B', name: 'Seamless Sports Bra', likelihood: 7.2, shoppers: 41 },
    { initial: 'S', name: 'Running Socks (3 pack)', likelihood: 5.1, shoppers: 18 },
    { initial: 'H', name: 'Sweat Headband', likelihood: 4.6, shoppers: 1 },
    { initial: 'W', name: 'Insulated Water Bottle', likelihood: 4.2, shoppers: 9 },
    { initial: 'Y', name: 'Yoga Mat', likelihood: 3.4, shoppers: 2 },
    { initial: 'T', name: 'Gym Towel', likelihood: 2.6, shoppers: 12 },
    { initial: 'G', name: 'Gift Card £50', likelihood: 1.4, shoppers: 5 },
];

// Candidates for "similar" under each rule. Att1 = category, Att2 = brand.
export const similarCandidates: Array<{ initial: string; name: string; categories: Array<string>; brand: string }> = [
    { initial: 'S', name: 'Seamless Sculpt Leggings', categories: ['Leggings', 'Yoga'], brand: 'Aerflex' },
    { initial: 'R', name: 'Ribbed Leggings', categories: ['Leggings', 'Yoga'], brand: 'Northline' },
    { initial: 'Y', name: 'Yoga Joggers', categories: ['Joggers', 'Yoga'], brand: 'Aerflex' },
    { initial: 'H', name: 'Running Shorts', categories: ['Shorts'], brand: 'Aerflex' },
    { initial: 'J', name: 'Track Jacket', categories: ['Jackets'], brand: 'Stride' },
];

export const SIMILAR_RULES = ['Att1', 'AnyAtt1', 'Att2', 'AnyAtt1&2', 'Att1&2'] as const;

export const isSimilar = (rule: string, candidate: typeof similarCandidates[number]) => {
    const own = exampleProduct.categories;
    const sameCategories = candidate.categories.length === own.length && candidate.categories.every((category) => own.includes(category));
    const anyCategory = candidate.categories.some((category) => own.includes(category));
    const sameBrand = candidate.brand === exampleProduct.brand;
    switch (rule) {
        case 'Att1': return sameCategories;
        case 'AnyAtt1': return anyCategory;
        case 'Att2': return sameBrand;
        case 'AnyAtt1&2': return anyCategory && sameBrand;
        case 'Att1&2': return sameCategories && sameBrand;
        default: return false;
    }
};

// A time window in plain words ("≈ 3 years"), from the field's own unit.
export type WindowUnit = 'months' | 'weeks' | 'days';
const DAYS_PER: Record<WindowUnit, number> = { months: 30.44, weeks: 7, days: 1 };

export const windowInDays = (amount: number, unit: WindowUnit) => amount * DAYS_PER[unit];
