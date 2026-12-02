// PROTOTYPE: in-memory fixture data for the mock API. Fictional store, people and products.
// Counts are chosen to match the Figma "Recommendation Rules" home (80:5641).

export const SITE_ID = 'snp4ch1c';
export const WEBSITE_ID = 101;
export const USER_ID = 42;

export const user = {
    id: USER_ID,
    enabled: true,
    email: 'vanessa.diaz@example.com',
    firstName: 'Vanessa',
    lastName: 'Diaz',
    companyName: 'Snapa Chica',
    addressLine1: '', addressLine2: '', city: '', subdivision: '', postalCode: '',
    countryCode: 'US',
    phoneNumber: '',
    timezoneIdentifier: null,
    createdAt: '2024-01-01T00:00:00Z',
    trialEndAt: '',
    referer: '',
    websites: {
        [SITE_ID]: { id: WEBSITE_ID, websiteId: WEBSITE_ID, siteId: SITE_ID, domainName: 'snapa-chica-clothing.myshopify.com', name: 'snapa-chica-clothing.myshopify', enabled: true },
        'tr41lgr0': { id: 102, websiteId: 102, siteId: 'tr41lgr0', domainName: 'trailgrove-outdoor.com', name: 'trailgrove-outdoor.com', enabled: true },
        'h0m3lnn9': { id: 103, websiteId: 103, siteId: 'h0m3lnn9', domainName: 'homeline-living.com', name: 'homeline-living.com', enabled: true },
    },
    websiteRoles: { '': [], [SITE_ID]: ['master'], 'tr41lgr0': ['master'], 'h0m3lnn9': ['master'] },
    notificationSubscriptions: {},
};

export const website = (siteId: string) => {
    const site = Object.values(user.websites).find((w) => w.siteId === siteId) ?? user.websites[SITE_ID];
    return {
        id: site.id, siteId: site.siteId, name: site.name, domainName: site.domainName, platform: 'shopify', enabled: true,
        priorityType: 'standard', deactivatedAt: '', currencyCode: 'USD', key: '', secretKey: '', createdAt: '2024-01-01T00:00:00Z'
    };
};

export const feeds = (siteId: string) => ({
    feeds: [{
        id: 7, websiteId: website(siteId).id, format: 'shopify', updateIntervalMinutes: 1440, streamingMode: 'NONE', name: 'catalog',
        indexStatus: 'done', validationStatus: 'done', lastIndexed: '2026-11-17T10:00:00Z', nextIndexTime: '2026-11-18T10:00:00Z',
        activeIndexVersion: 'v1', executionMode: 'standard'
    }],
    nextPageToken: null
});

export const featurePermissions = {
    featurePermissions: [
        'personalization-generator', 'personalized-recommendations', 'personalized-search', 'bundle-recommendations',
        'email-recommendations', 'personalized-segments', 'customer-configured-badges'
    ].map((name) => ({ name, enabled: true }))
        .concat(['conversational-search-enabled', 'nlp-summarization-enabled', 'hybrid-search-enabled'].map((name) => ({ name, enabled: false })))
};

export const searchConfigurations = { searchConfigurations: [{ id: 1, name: 'language', type: 'index', value: 'en', feedId: 7 }] };

export const notifications = { notifications: [], nextPageToken: null };

// Mutable so Restart / Cancel update behave like the real generator.
export const systemStatus = {
    overallStatus: 'Completed',
    lastGeneratorCompletion: '2026-11-17T10:00:00Z',
    message: 'Completed'
};

// A started update walks through the generator's steps by elapsed time (ms since start), then completes.
// The console polls the status every 5 s while an update runs, so each step shows for a poll or two.
export const updateRun: { startedAt: number | null } = { startedAt: null };
export const UPDATE_STEPS: Array<[number, string, string]> = [
    [0, 'QueuedForOrchestration', 'Queued for orchestration'],
    [4000, 'RunningExtractor', 'Pulling data'],
    [11000, 'RunningGenerator', 'Generating recommendations'],
    [19000, 'Completed', 'Completed'],
];

// Sales pull (Pull Sales Data). Same idea: a started pull runs for a few seconds, then finishes.
export const salesExtraction = {
    status: 'Finished',
    message: '',
    numSalesPulled: 48210,
    numFailedMonths: 0,
    duration: 3,
    completedAt: '2026-11-16T12:33:00Z' as string | null,
};
export const salesRun: { startedAt: number | null } = { startedAt: null };

// What the last update did with the catalog and the rules (System Status stats). Totals match the categories:
// Women + Men + Kids + Home + Accessories = 31,701 products. Contextual groups follow the Gender grouping rule.
export const exclusionStats = {
    globalExclusions: { 'Out of stock': 2140 },
    inactiveProducts: { Discontinued: 412 },
    boostRules: { 'New season': 1186, 'High margin': 734, 'Snapa Chica own label': 2412, Bestsellers: 500 },
    contextualGroupings: { Women: 12480, Men: 9876, Unisex: 5225, Girls: 2240, Boys: 1880 },
    totalExcluded: 2140,
    percentExcluded: 6.75,
    totalInactive: 412,
    percentInactive: 1.3,
    acceptablePercentExcludedThreshold: 50,
};

const stat = (name: string, value: number | string, isPublic = true) => ({
    name, stat: typeof value === 'number' ? value.toLocaleString('en-US') : value, isPublic,
});
export const overallStats = [
    stat('NumExportedItems', 31701), stat('NumNonvisibleItems', 0), stat('NumExclusions', 2140), stat('NumUsableItems', 29561),
    stat('NumTotalCustomers', 18240), stat('NumItems', 31701, false), stat('NumOfItemsSoldLessThanOrEqualTo10Times', 22874, false),
    stat('NumOfItemsSoldMoreThan10Times', 6687, false), stat('NumCustomers', 12960), stat('NumEmailCustomers', 2410, false),
    stat('NumRegisteredCustomers', 15830, false), stat('NumRegisteredCustomersWithPurchases', 9214),
    stat('PercentageCustomersWithPurchases', '58%', false), stat('NumRegisteredCustomersInactive', 3305),
    stat('NumAnonymousUsers', 21470), stat('NumOfUsersBoughtMoreThan10Items', 1288), stat('NumRawSales', 48210),
    stat('NumSales', 46733), stat('NumUniqueSales', 39518), stat('NumRawClicks', 1824400), stat('NumClicks', 1760150),
    stat('NumUniqueClicks', 985160), stat('NumAtt1s', 28), stat('NumAtt2s', 214), stat('NumFilters', 5),
];

// A fashion catalog with nested categories ("Women > Activewear > Leggings & Tights") and the promotional
// categories (9xxxx) that make products look similar when they aren't — the Similarity Settings preview uses them.
const categoryRows: Array<[string, string, number]> = [
    ['10001', 'Women', 12480], ['10014', 'Women > Activewear', 2310], ['10027', 'Women > Activewear > Leggings & Tights', 486],
    ['10031', 'Women > Activewear > Sports Bras', 212], ['10045', 'Women > Dresses', 1904], ['10052', 'Women > Knitwear', 733],
    ['20001', 'Men', 9876], ['20019', 'Men > Swimwear', 318], ['20023', 'Men > Hoodies & Sweatshirts', 641], ['20030', 'Men > Joggers', 402],
    ['30001', 'Kids', 4120], ['30007', 'Kids > Girls’ Activewear', 188], ['40001', 'Home', 2210], ['40012', 'Home > Candles & Fragrance', 264],
    ['40018', 'Home > Yoga & Fitness', 97], ['50001', 'Accessories', 3015], ['50009', 'Accessories > Bags', 540],
    ['90001', 'Sale', 6420], ['90002', 'Clearance', 1388], ['90003', 'New In', 1152], ['90004', 'Gift Ideas', 2034], ['90005', 'Gift Cards', 6],
    ['90006', 'Bestsellers', 500], ['90007', 'Back in Stock', 73], ['90008', 'Online Exclusives', 311],
    ['90009', 'Last Chance — Final Reductions, Up to 70% Off Selected Lines', 2876], ['90010', 'Black Friday 2026 Early Access', 0],
    ['90011', 'Trade & Wholesale Only', 14],
];

// GET sites/{siteId}/categories — PersonalizationCategories[]
export const categories = categoryRows.map(([categoryId, name, numProducts]) => {
    const leaf = name.split(' > ').pop() ?? name;
    return {
        categoryId,
        name,
        displayName: leaf,
        pageLink: `/collections/${leaf.toLowerCase().replace(/[^a-z]+/g, '-')}`,
        numProducts,
    };
});

const productNames = ['Linen Wrap Dress', 'Ribbed Tank Top', 'High-Rise Joggers', 'Oversized Hoodie', 'Pleated Midi Skirt', 'Cropped Denim Jacket', 'Satin Slip Dress', 'Knit Cardigan'];

export const productLookup = (skus: Array<string>) => skus.map((s, i) => ({
    sku: s, id: s, name: productNames[i % productNames.length], imageLink: '', siblingIds: [], exclusionCause: [], isInactive: false, isExcluded: false
}));

const brands = ['Snapa Chica', 'Lumen & Co', 'Northfold', 'Marisol', 'Oak Thread', 'Vela Studio', 'Cinder', 'Halden', 'Pico Basics', 'Saltmarsh'];
const sku = (n: number) => `SC-${String(10000 + n)}`;
const range = (count: number) => Array.from({ length: count }, (_, i) => i);
// Brand lookup (brand rule pickers) and the product search the rule forms use to pick products.
export const brandList = brands.map((name, i) => ({ name, imageLink: '', numProducts: [2412, 860, 1204, 733, 951, 488, 1310, 642, 1777, 395][i] }));

const colours = ['Black', 'Ivory', 'Navy', 'Sage', 'Rust', 'Stone'];
const catalogSample = range(240).map((i) => {
    const name = `${colours[i % colours.length]} ${productNames[Math.floor(i / colours.length) % productNames.length]}`;
    return { uid: sku(i), id: sku(i), sku: sku(i), name: i < 48 ? name : `${name} ${Math.floor(i / 48) + 1}`, imageUrl: '' };
});

// search.json: the sample products matching q. With no query, totalResults is the whole catalog (31,701).
export const searchProducts = (query: string, perPage: number) => {
    const q = query.trim().toLowerCase();
    const matches = q ? catalogSample.filter((p) => p.name.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q)) : catalogSample;
    const results = matches.slice(0, perPage);
    const totalResults = q ? matches.length : 31701;
    return {
        pagination: { totalResults, begin: results.length ? 1 : 0, end: results.length, currentPage: 1, totalPages: Math.max(1, Math.ceil(totalResults / perPage)), previousPage: 0, nextPage: 0, perPage, defaultPerPage: 24 },
        facets: [], filterSummary: [], results, merchandising: { redirect: '', content: {}, campaigns: [] },
    };
};

const basicRule = (name: string, field: string, operand: string) => ({ name, ruleType: 'basic', field, operator: 'equals', operand: [operand] });

export const personalizationSettings: Record<string, unknown> = {
    generatorSettings: {
        version: 1,
        settings: {
            minMax: { minLikelihood: '3', minCommon: '2' },
            // Realistic edits, so the page shows its "Changed · default" lines: longer sales window, search cross-sell off.
            recs: { salesMonths: '36', clickStreamWeeks: '26', searchWeeks: 0, numTopSearches: 10000 },
            topSell: { rangeInDays: '90', filterTopSellers: '0' },
            similar: { clickStreamRule: 'AnyAtt1&2', topSellerRule: 'Att1' },
        },
    },
    globalExclusions: {
        version: 1,
        exclusionRules: [basicRule('Out of stock', 'ss_in_stock', '0')],
        inactiveRules: [basicRule('Discontinued', 'status', 'discontinued')],
    },
    boostRules: {
        version: 1,
        rules: ['New season', 'High margin', 'Snapa Chica own label', 'Bestsellers'].map((name, i) => ({
            name, level: i === 0 ? 'high' : 'medium', startDate: 1763000000, rule: { ruleType: 'basic', field: 'tag', operator: 'equals', operand: [name.toLowerCase()] }
        })),
    },
    contextualGroupings: {
        version: 1,
        ruleGroups: [[{ name: 'Gender', type: 'single', field: 'gender' }]],
    },
    // 3,339 seed brands with blocked brands; the first 768 also boost brands (brand cross-sell).
    brandRules: {
        version: 1,
        rules: range(3339).map((i) => ({
            seed: `${brands[i % brands.length]} ${Math.floor(i / brands.length) + 1}`,
            blocked: [brands[(i + 3) % brands.length]],
            boosted: i < 768 ? [{ id: brands[(i + 1) % brands.length], min: 1, max: 3 }] : [],
        })),
    },
    similarProductRules: { version: 1, rules: range(600).map((i) => ({ seed: sku(i), blocked: [], boosted: [sku(i + 5000)] })) },
    upsellFilterEnabled: false,
    crossSellProductRules: { version: 1, rules: range(3300).map((i) => ({ seed: sku(i), blocked: [], boosted: [sku(i + 9000)] })) },
    categoryRules: {
        version: 1,
        rules: range(233).map((i) => ({ seed: `cat-${i}`, blocked: [], boosted: [{ id: `cat-${i + 300}`, min: 1, max: 2 }] })),
    },
    // Clearance and Last Chance start ignored; Sale, New In and Gift Ideas don't, so the shopper preview
    // on Similarity Settings opens with products that only match through those promotions.
    ignoredCategories: { version: 1, categoryIds: ['90002', '90009'] },
};
