// PROTOTYPE: in-memory fixture data for the mock API. Fictional store, people, campaigns and banners.
// The shell fixtures (user, sites, feeds, permissions) are the same as in the rules prototype.
import { Asset } from '@/models/Asset';
import { Banner, BannerContent } from '@/models/Banner';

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
        indexStatus: 'done', validationStatus: 'done', lastIndexed: daysFromNow(-1), nextIndexTime: daysFromNow(0),
        activeIndexVersion: 'v1', executionMode: 'standard'
    }],
    nextPageToken: null
});

export const featurePermissions = {
    featurePermissions: [
        'personalization-generator', 'personalized-recommendations', 'personalized-search', 'bundle-recommendations',
        'email-recommendations', 'personalized-segments', 'customer-configured-badges', 'inline-content'
    ].map((name) => ({ name, enabled: true }))
        .concat(['conversational-search-enabled', 'nlp-summarization-enabled', 'hybrid-search-enabled'].map((name) => ({ name, enabled: false })))
};

export const searchConfigurations = { searchConfigurations: [{ id: 1, name: 'language', type: 'index', value: 'en', feedId: 7 }] };

export const notifications = { notifications: [], nextPageToken: null };

// Dates relative to today, so Live / Scheduled / Ended stay right whenever the prototype is opened.
function daysFromNow(days: number, hour = 9) {
    const date = new Date();
    date.setUTCDate(date.getUTCDate() + days);
    date.setUTCHours(hour, 0, 0, 0);
    return date.toISOString();
}

// ---- Banner library -------------------------------------------------------------------------------------------

const IMG = '/prototype/banners';

const content = (patch: Partial<BannerContent>): BannerContent => ({
    type: 'image', src: '', href: '', alt: '', title: '', width: '', height: '', html: '', ...patch,
});

// Campaigns that use library banners. Screen 3 (campaign picker) builds the campaign fixtures on this list.
export const campaignTitles: Record<number, string> = {
    301: 'Homepage — Winter',
    302: 'Search: coats & jackets',
    303: 'Women > Knitwear',
    304: 'Landing page: Black Friday',
    305: 'Search: gifts',
    306: 'Men > Hoodies & Sweatshirts',
    307: 'Women > Dresses',
    308: 'Search: linen',
    309: 'Kids',
    310: 'Search: boots',
    311: 'Women > Coats & Jackets > Wool & Cashmere Blends',
    312: 'Men > Shirts',
    313: 'Sale > Last chance',
    314: 'Search: party dresses',
    315: 'Site-wide default',
    316: 'Holiday season (site-wide)',
};

// The campaign list the banner editor's Campaigns step shows. triggerType 'global' is a Default Campaign in the
// console (runs across the whole site), shown as Global; every other trigger targets searches, categories or landing
// pages, shown as Local. Dates make the status: Active, Scheduled, Ended or Disabled.
export type CampaignSeed = { id: number; triggerType: string; enabled: boolean; startAt: string | null; endAt: string | null };

export const campaignSeeds: Array<CampaignSeed> = [
    { id: 315, triggerType: 'global', enabled: true, startAt: null, endAt: null },
    { id: 316, triggerType: 'global', enabled: true, startAt: daysFromNow(14), endAt: daysFromNow(40) },
    { id: 301, triggerType: 'landing-page', enabled: true, startAt: daysFromNow(-30), endAt: daysFromNow(60) },
    { id: 302, triggerType: 'search', enabled: true, startAt: null, endAt: null },
    { id: 303, triggerType: 'filter', enabled: true, startAt: null, endAt: null },
    { id: 304, triggerType: 'landing-page', enabled: true, startAt: daysFromNow(-10), endAt: daysFromNow(2) },
    { id: 305, triggerType: 'search', enabled: true, startAt: daysFromNow(5), endAt: daysFromNow(30) },
    { id: 306, triggerType: 'filter', enabled: true, startAt: null, endAt: null },
    { id: 307, triggerType: 'filter', enabled: true, startAt: null, endAt: null },
    { id: 308, triggerType: 'search', enabled: false, startAt: null, endAt: null },
    { id: 309, triggerType: 'filter', enabled: true, startAt: null, endAt: null },
    { id: 310, triggerType: 'search', enabled: true, startAt: null, endAt: null },
    { id: 311, triggerType: 'filter', enabled: true, startAt: null, endAt: null },
    { id: 312, triggerType: 'filter', enabled: true, startAt: null, endAt: null },
    { id: 313, triggerType: 'filter', enabled: true, startAt: daysFromNow(-60), endAt: daysFromNow(-3) },
    { id: 314, triggerType: 'search', enabled: true, startAt: daysFromNow(10), endAt: daysFromNow(35) },
];

const FREE_SHIPPING_HTML = '<div style="background:#283E57;color:#fff;font:600 15px/1.4 Inter,Arial,sans-serif;padding:14px 20px;text-align:center;letter-spacing:.02em">'
    + 'Free shipping on orders over $75 · Free returns within 30 days <a href="/pages/shipping" style="color:#9FD3FF;margin-left:8px">Details</a></div>';

const SNAPA_CLUB_HTML = '<div style="background:#FBEFE6;color:#5B3A29;font:15px/1.5 Inter,Arial,sans-serif;padding:20px;text-align:center">'
    + '<strong style="display:block;font-size:18px;margin-bottom:4px">Join Snapa Club</strong>'
    + 'Members get early access to sales and 10% off their first order. '
    + '<a href="/account/register" style="color:#B5532A;font-weight:600">Sign up free</a></div>';

type BannerSeed = Omit<Banner, 'campaigns' | 'draft' | 'inlineSize'> & { draft?: boolean; inlineSize?: Banner['inlineSize']; usedIn: Array<[number, Banner['placements'][0], number?]> };

const seeds: Array<BannerSeed> = [
    {
        id: 1, name: 'Winter Sale — up to 40% off', enabled: true, placements: ['header', 'banner'],
        desktop: content({ assetId: 1, src: `${IMG}/winter-sale-desktop.svg`, href: '/collections/sale', alt: 'Winter Sale, up to 40% off coats and knitwear', title: 'Winter Sale' }),
        mobile: content({ assetId: 2, src: `${IMG}/winter-sale-mobile.svg`, href: '/collections/sale', alt: 'Winter Sale, up to 40% off', title: 'Winter Sale' }),
        startAt: daysFromNow(-6), endAt: daysFromNow(24), createdAt: daysFromNow(-20), updatedAt: daysFromNow(-2, 14),
        usedIn: [[301, 'header'], [302, 'banner'], [303, 'header']],
    },
    {
        id: 2, name: 'Free shipping over $75', enabled: true, placements: ['header', 'banner', 'footer'],
        desktop: content({ assetId: 7, type: 'html', html: FREE_SHIPPING_HTML }),
        mobile: null,
        startAt: null, endAt: null, createdAt: daysFromNow(-140), updatedAt: daysFromNow(-31, 11),
        usedIn: [[315, 'footer'], [305, 'banner'], [306, 'footer'], [307, 'footer']],
    },
    {
        id: 3, name: 'New In: The Linen Edit', enabled: true, placements: ['inline', 'left'], inlineSize: { columns: 2, rows: 1 },
        desktop: content({ assetId: 3, src: `${IMG}/linen-edit-desktop.svg`, href: '/collections/linen', alt: 'The Linen Edit, new linen dresses and shirts', title: 'The Linen Edit' }),
        mobile: content({ assetId: 4, src: `${IMG}/linen-edit-mobile.svg`, href: '/collections/linen', alt: 'The Linen Edit', title: 'The Linen Edit' }),
        startAt: daysFromNow(8), endAt: daysFromNow(45), createdAt: daysFromNow(-3), updatedAt: daysFromNow(-1, 16),
        usedIn: [[308, 'inline', 5]],
    },
    {
        id: 4, name: 'Black Friday Early Access', enabled: true, placements: ['header'],
        desktop: content({ assetId: 5, src: `${IMG}/black-friday-desktop.svg`, href: '/pages/black-friday', alt: 'Black Friday early access for Snapa Club members', title: 'Black Friday Early Access' }),
        mobile: null,
        startAt: daysFromNow(-9), endAt: daysFromNow(-1, 23), createdAt: daysFromNow(-25), updatedAt: daysFromNow(-9, 8),
        usedIn: [[304, 'header']],
    },
    {
        id: 5, name: 'How we make our knitwear', enabled: true, placements: ['inline'],
        desktop: content({ assetId: 9, type: 'video', src: 'https://www.youtube.com/watch?v=snapaKnit01', title: 'How we make our knitwear', width: '400', height: '300' }),
        mobile: null,
        startAt: null, endAt: null, createdAt: daysFromNow(-60), updatedAt: daysFromNow(-12, 13),
        usedIn: [],
    },
    {
        id: 6, name: 'Gift cards', enabled: false, placements: ['left', 'inline'],
        desktop: content({ assetId: 6, src: `${IMG}/gift-cards.svg`, href: '/products/gift-card', alt: 'Snapa Chica gift cards from $25', title: 'Gift cards' }),
        mobile: null,
        startAt: null, endAt: null, createdAt: daysFromNow(-80), updatedAt: daysFromNow(-40, 10),
        usedIn: [[305, 'left']],
    },
    {
        id: 7, name: 'Snapa Club sign-up', enabled: true, placements: ['footer', 'banner'],
        desktop: content({ assetId: 8, type: 'html', html: SNAPA_CLUB_HTML }),
        mobile: null,
        startAt: null, endAt: null, createdAt: daysFromNow(-200), updatedAt: daysFromNow(-5, 17),
        usedIn: [[309, 'footer']],
    },
    {
        id: 8, name: 'Activewear lookbook', enabled: true, placements: ['banner'],
        desktop: content({ assetId: 10, type: 'video', src: 'https://vimeo.com/snapa/activewear', title: 'Activewear lookbook', width: '640', height: '360' }),
        mobile: null,
        startAt: daysFromNow(36), endAt: null, createdAt: daysFromNow(-4), updatedAt: daysFromNow(-4, 15),
        usedIn: [],
    },
    {
        // Still being put together, so the list always shows the Draft status.
        id: 9, name: 'Spring Preview — sneak peek', enabled: false, draft: true, placements: ['banner'],
        desktop: content({ src: `${IMG}/linen-edit-desktop.svg`, href: '/collections/spring', alt: 'A first look at the spring collection', title: 'Spring Preview' }),
        mobile: null,
        startAt: daysFromNow(60), endAt: daysFromNow(90), createdAt: daysFromNow(-1), updatedAt: daysFromNow(0, 10),
        usedIn: [],
    },
];

// A banner fits one placement (the first listed) and every campaign shows it there.
const toBanner = ({ usedIn, draft = false, inlineSize = { columns: 1, rows: 1 }, placements, ...banner }: BannerSeed): Banner => ({
    ...banner,
    draft,
    inlineSize,
    placements: placements.slice(0, 1),
    campaigns: usedIn.map(([id, , position]) => ({
        id, title: campaignTitles[id], placement: placements[0],
        ...(placements[0] === 'inline' ? { position: position ?? 1 } : {}),
    })),
});

// Mutable: create / update / delete really change the list until the page is reloaded.
export const banners: Array<Banner> = seeds.map(toBanner);
export const bannerIds = { next: 100 };

// ---- Asset library --------------------------------------------------------------------------------------------
// Images, videos and HTML snippets saved once and reused in banners. The banners above point at these through
// content.assetId; the mock API works out each asset's usedIn from them. Mutable: uploads and deletes change it.

type AssetSeed = Omit<Asset, 'usedIn' | 'html' | 'alt' | 'src'> & Partial<Asset>;

const asset = (seed: AssetSeed): Asset => ({
    src: '', html: '', alt: '', usedIn: [], ...seed,
});

export const assets: Array<Asset> = [
    asset({ id: 1, name: 'Winter Sale hero (desktop)', type: 'image', src: `${IMG}/winter-sale-desktop.svg`, alt: 'Winter Sale, up to 40% off coats and knitwear', createdAt: daysFromNow(-21), updatedAt: daysFromNow(-21) }),
    asset({ id: 2, name: 'Winter Sale hero (mobile)', type: 'image', src: `${IMG}/winter-sale-mobile.svg`, alt: 'Winter Sale, up to 40% off', createdAt: daysFromNow(-21), updatedAt: daysFromNow(-21) }),
    asset({ id: 3, name: 'Linen Edit (desktop)', type: 'image', src: `${IMG}/linen-edit-desktop.svg`, alt: 'The Linen Edit, new linen dresses and shirts', createdAt: daysFromNow(-14), updatedAt: daysFromNow(-9) }),
    asset({ id: 4, name: 'Linen Edit (mobile)', type: 'image', src: `${IMG}/linen-edit-mobile.svg`, alt: 'The Linen Edit', createdAt: daysFromNow(-14), updatedAt: daysFromNow(-14) }),
    asset({ id: 5, name: 'Black Friday early access', type: 'image', src: `${IMG}/black-friday-desktop.svg`, alt: 'Black Friday early access for Snapa Club members', createdAt: daysFromNow(-10), updatedAt: daysFromNow(-3, 16) }),
    asset({ id: 6, name: 'Gift cards tile', type: 'image', src: `${IMG}/gift-cards.svg`, alt: 'Snapa Chica gift cards from $25', createdAt: daysFromNow(-40), updatedAt: daysFromNow(-40) }),
    asset({ id: 7, name: 'Free shipping strip', type: 'html', html: FREE_SHIPPING_HTML, createdAt: daysFromNow(-60), updatedAt: daysFromNow(-30) }),
    asset({ id: 8, name: 'Snapa Club sign-up', type: 'html', html: SNAPA_CLUB_HTML, createdAt: daysFromNow(-35), updatedAt: daysFromNow(-35) }),
    asset({ id: 9, name: 'Knitwear: how it is made', type: 'video', src: 'https://www.youtube.com/watch?v=snapaKnit01', createdAt: daysFromNow(-18), updatedAt: daysFromNow(-18) }),
    asset({ id: 10, name: 'Activewear lookbook', type: 'video', src: 'https://vimeo.com/snapa/activewear', createdAt: daysFromNow(-7), updatedAt: daysFromNow(-7) }),
    // Not used by any banner yet.
    asset({ id: 11, name: 'Spring teaser (square)', type: 'image', src: `${IMG}/linen-edit-mobile.svg`, alt: 'A first look at the spring collection', createdAt: daysFromNow(-2, 11), updatedAt: daysFromNow(-2, 11) }),
];
export const assetIds = { next: 100 };

export const resetBanners = () => {
    banners.splice(0, banners.length, ...seeds.map(toBanner));
};

// Enough banners to hit MAX_BANNERS, for the "limit reached" state.
export const manyBanners = (max: number): Array<Banner> => Array.from({ length: max }, (_, i) => {
    const source = banners[i % banners.length] ?? toBanner(seeds[i % seeds.length]);
    return { ...source, id: 1000 + i, name: i < banners.length ? source.name : `${source.name} ${Math.floor(i / banners.length) + 1}` };
});

// "Worst content": the banners that break layouts. A 60-character name, a banner in 14 campaigns,
// placement, an empty HTML banner (no thumbnail), and one that started long ago and runs for a year.
const allCampaigns = Object.keys(campaignTitles).map(Number);
export const worstBanners: Array<Banner> = [
    toBanner({
        id: 901, name: 'Holiday gift guide for her, him and the kids — limited edition', enabled: true,
        placements: ['header', 'banner', 'left', 'inline', 'footer'],
        desktop: content({ src: `${IMG}/gift-cards.svg`, href: '/pages/gift-guide', alt: 'Holiday gift guide', title: 'Holiday gift guide' }),
        mobile: content({ src: `${IMG}/winter-sale-mobile.svg`, href: '/pages/gift-guide', alt: 'Holiday gift guide', title: 'Holiday gift guide' }),
        startAt: daysFromNow(-3), endAt: daysFromNow(29), createdAt: daysFromNow(-10), updatedAt: daysFromNow(0, 12),
        usedIn: allCampaigns.map((id, i): [number, Banner['placements'][0]] =>
            [id, (['header', 'banner', 'left', 'inline', 'footer'] as const)[i % 5]]),
    }),
    toBanner({
        id: 902, name: 'Untitled HTML banner (draft)', enabled: false, draft: true, placements: ['footer'],
        desktop: content({ type: 'html', html: '' }), mobile: null,
        startAt: null, endAt: null, createdAt: daysFromNow(-1), updatedAt: daysFromNow(-1, 9),
        usedIn: [],
    }),
    toBanner({
        id: 903, name: 'Year-round loyalty programme reminder', enabled: true, placements: ['left'],
        desktop: content({ type: 'html', html: SNAPA_CLUB_HTML }), mobile: null,
        startAt: daysFromNow(-300), endAt: daysFromNow(65), createdAt: daysFromNow(-310), updatedAt: daysFromNow(-90, 18),
        usedIn: [[306, 'left'], [307, 'left']],
    }),
];
