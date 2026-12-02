// PROTOTYPE: the in-memory API behind src/services/api/http. Matches on the URL path only (the
// NEXT_PUBLIC_* base URLs are unset here) and returns axios-shaped responses with fixtures.
import { MAX_BANNERS } from '@/store/banners/slice';
import { Asset, SaveAsset } from '@/models/Asset';
import { Banner, BANNER_STATS_PERIODS, BannerStatsPeriod, DEFAULT_BANNER_STATS_PERIOD, SaveBanner } from '@/models/Banner';
import { bannerStats, bannerStatsDetail } from '@/prototype/fixtures/banner-stats';
import { AxiosResponse, Data, Params } from '@/services/api/http/types';
import { getFlattenedTranslations } from '@/utils/translation/getFlattenedTranslations';
import * as fx from '@/prototype/fixtures';
import { getTweaks, LATENCY_MS } from '@/prototype/tweaks/tweaks';

type Method = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
type Handler = (match: RegExpMatchArray, params: Params | undefined, data: Data | undefined) => unknown;

const NOT_FOUND = Symbol('not-found');
const SERVER_ERROR = Symbol('server-error');

// What the banner list answers for the current "Banner list" tweak.
const bannerList = (): Array<Banner> => {
    const { bannerData } = getTweaks();
    // "No banners yet" hides the sample banners but keeps any you create while reviewing (ids from 100).
    if (bannerData === 'empty') return fx.banners.filter((b) => b.id >= 100);
    if (bannerData === 'max') return fx.manyBanners(MAX_BANNERS);
    if (bannerData === 'worst') return [...fx.worstBanners, ...fx.banners];
    return fx.banners;
};

// The ?period= of a stats request: 7, 30 or 90 days (anything else: 30).
const statsPeriod = (params: Params | undefined): BannerStatsPeriod => {
    const asked = Number((params as Record<string, unknown> | undefined)?.period);
    return (BANNER_STATS_PERIODS as Array<number>).includes(asked) ? asked as BannerStatsPeriod : DEFAULT_BANNER_STATS_PERIOD;
};

const bannerRoute = (handler: Handler): Handler => (match, params, data) =>
    (getTweaks().failBannerRequests ? SERVER_ERROR : handler(match, params, data));

// The asset list for the current "Asset list" tweak, each with the banners that use it (desktop or mobile content).
const assetList = (): Array<Asset> => {
    const list = getTweaks().assetData === 'empty' ? fx.assets.filter((a) => a.id >= 100) : fx.assets;
    return list.map(withUsage);
};

const withUsage = (asset: Asset): Asset => ({
    ...asset,
    usedIn: fx.banners
        .filter((b) => b.desktop.assetId === asset.id || b.mobile?.assetId === asset.id)
        .map((b) => ({ id: b.id, name: b.name })),
});

const saveAsset = (id: number, data: SaveAsset, existing?: Asset): Asset => {
    const now = new Date().toISOString();
    return withUsage({ ...data, id, usedIn: [], createdAt: existing?.createdAt ?? now, updatedAt: now });
};

const saveBanner = (id: number, data: SaveBanner, existing?: Banner): Banner => {
    const now = new Date().toISOString();
    return {
        ...data,
        id,
        // The editor sends the campaigns it's attached to (Campaigns card), all in the banner's one placement.
        // The list's quick toggle sends the banner's own campaigns back.
        draft: data.draft ?? false,
        inlineSize: data.inlineSize ?? existing?.inlineSize ?? { columns: 1, rows: 1 },
        campaigns: (data.campaigns ?? existing?.campaigns ?? []).filter((c) => data.placements.includes(c.placement)),
        createdAt: existing?.createdAt ?? now,
        updatedAt: now,
    };
};

const routes: Array<{ method: Method; pattern: RegExp; handler: Handler }> = [
    { method: 'GET', pattern: /\/api\/translations\/([^/]+)$/, handler: (m) => getFlattenedTranslations(m[1]) },
    { method: 'GET', pattern: /v1\/core\/users\/[^/]+$/, handler: () => fx.user },
    { method: 'GET', pattern: /v1\/core\/sites$/, handler: () => ({ websites: Object.values(fx.user.websites).map((w) => fx.website(w.siteId)), nextPageToken: null }) },
    { method: 'GET', pattern: /v1\/core\/sites\/([^/]+)$/, handler: (m) => fx.website(m[1]) },
    { method: 'GET', pattern: /v1\/core\/sites\/([^/]+)\/feeds$/, handler: (m) => fx.feeds(m[1]) },
    { method: 'GET', pattern: /v1\/core\/sites\/[^/]+\/featurePermissions$/, handler: () => fx.featurePermissions },
    { method: 'GET', pattern: /v1\/core\/sites\/[^/]+\/searchConfigurations$/, handler: () => fx.searchConfigurations },
    { method: 'GET', pattern: /v1\/core\/sites\/[^/]+\/fields$/, handler: () => ({ fields: [], nextPageToken: null }) },
    { method: 'GET', pattern: /v1\/core\/sites\/[^/]+\/secrets\/[^/]+$/, handler: () => ({ value: 'proto' }) },
    { method: 'GET', pattern: /v1\/core\/tmp\/user\/notifications$/, handler: () => fx.notifications },

    // Campaigns, for the banner editor's Attach to Campaign picker (only id and title are read).
    {
        method: 'GET', pattern: /v1\/core\/sites\/[^/]+\/merchandisingCampaigns$/,
        handler: () => ({
            merchandisingCampaigns: Object.entries(fx.campaignTitles).map(([id, title]) => ({ id: Number(id), title })),
            nextPageToken: null,
        }),
    },
    // Asset library (Visual Promotions > Assets). Fails with the banner requests tweak.
    { method: 'GET', pattern: /v1\/core\/sites\/[^/]+\/assets$/, handler: bannerRoute(() => ({ assets: assetList() })) },
    {
        method: 'POST', pattern: /v1\/core\/sites\/[^/]+\/assets$/,
        handler: bannerRoute((_m, _p, data) => {
            const created = saveAsset(fx.assetIds.next++, data as SaveAsset);
            fx.assets.unshift(created);
            return created;
        })
    },
    {
        method: 'PUT', pattern: /v1\/core\/sites\/[^/]+\/assets\/(\d+)$/,
        handler: bannerRoute((m, _p, data) => {
            const index = fx.assets.findIndex((a) => a.id === Number(m[1]));
            if (index === -1) return NOT_FOUND;
            fx.assets[index] = saveAsset(Number(m[1]), data as SaveAsset, fx.assets[index]);
            return fx.assets[index];
        })
    },
    {
        method: 'DELETE', pattern: /v1\/core\/sites\/[^/]+\/assets\/(\d+)$/,
        handler: bannerRoute((m) => {
            const index = fx.assets.findIndex((a) => a.id === Number(m[1]));
            if (index === -1) return NOT_FOUND;
            fx.assets.splice(index, 1);
            // Banners keep their copy of the content; they just stop pointing at the asset.
            fx.banners.forEach((b) => {
                if (b.desktop.assetId === Number(m[1])) b.desktop.assetId = null;
                if (b.mobile?.assetId === Number(m[1])) b.mobile.assetId = null;
            });
            return {};
        })
    },
    // Banner library
    { method: 'GET', pattern: /v1\/core\/sites\/[^/]+\/banners$/, handler: bannerRoute(() => ({ banners: bannerList() })) },
    // Performance for the list's Performance column: every banner in the list, over the last 7 / 30 / 90 days.
    {
        method: 'GET', pattern: /v1\/core\/sites\/[^/]+\/banners\/stats$/,
        handler: bannerRoute((_m, params) => {
            const period = statsPeriod(params);
            return { period, stats: bannerStats(bannerList(), period) };
        })
    },
    // One banner's Performance drawer: the same numbers plus by campaign and by device.
    {
        method: 'GET', pattern: /v1\/core\/sites\/[^/]+\/banners\/(\d+)\/stats$/,
        handler: bannerRoute((m, params) => {
            const banner = bannerList().find((b) => b.id === Number(m[1]));
            return banner ? bannerStatsDetail(banner, statsPeriod(params)) : NOT_FOUND;
        })
    },
    {
        method: 'POST', pattern: /v1\/core\/sites\/[^/]+\/banners$/,
        handler: bannerRoute((_m, _p, data) => {
            const banner = saveBanner(fx.bannerIds.next++, data as SaveBanner);
            fx.banners.unshift(banner);
            return banner;
        })
    },
    {
        method: 'PUT', pattern: /v1\/core\/sites\/[^/]+\/banners\/(\d+)$/,
        handler: bannerRoute((m, _p, data) => {
            const index = fx.banners.findIndex((b) => b.id === Number(m[1]));
            if (index === -1) return NOT_FOUND;
            fx.banners[index] = saveBanner(Number(m[1]), data as SaveBanner, fx.banners[index]);
            return fx.banners[index];
        })
    },
    {
        method: 'DELETE', pattern: /v1\/core\/sites\/[^/]+\/banners\/(\d+)$/,
        handler: bannerRoute((m) => {
            const index = fx.banners.findIndex((b) => b.id === Number(m[1]));
            if (index === -1) return NOT_FOUND;
            fx.banners.splice(index, 1);
            return {};
        })
    },
];

const statusText: Record<number, string> = { 200: 'OK', 404: 'Not Found', 500: 'Internal Server Error' };
// A copy, as a real response would be: the store freezes what it is given, and the fixtures must stay editable.
const respond = (status: number, data: unknown) => ({ status, statusText: statusText[status], data: data === undefined ? data : structuredClone(data), headers: {}, config: {} } as AxiosResponse);

export const handleMockRequest = async (method: Method, url: string, params?: Params, data?: Data): Promise<AxiosResponse> => {
    const [path, queryString = ''] = url.split('?');
    // Query-string parameters are handed to the handlers along with the axios params.
    const allParams = { ...Object.fromEntries(new URLSearchParams(queryString)), ...(params ?? {}) } as Params;
    // A delay so loading states and skeletons show the way they do in the real app (tweak panel: Network).
    await new Promise((resolve) => setTimeout(resolve, LATENCY_MS[getTweaks().latency]));

    for (const route of routes) {
        if (route.method !== method) continue;
        const match = path.match(route.pattern);
        if (!match) continue;
        const body = route.handler(match, allParams, data);
        if (body === SERVER_ERROR) {
            return Promise.reject({ isAxiosError: true, message: 'Internal Server Error (prototype tweak)', response: respond(500, null) });
        }
        if (body !== NOT_FOUND) return respond(200, body);
        break;
    }

    // eslint-disable-next-line no-console
    console.info(`[prototype mock-api] no fixture for ${method} ${path} — answering 404`);
    return Promise.reject({ isAxiosError: true, message: 'Not Found (prototype mock)', response: respond(404, null) });
};
