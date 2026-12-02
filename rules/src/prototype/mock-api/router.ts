// PROTOTYPE: the in-memory API behind src/services/api/http. Matches on the URL path only (the
// NEXT_PUBLIC_* base URLs are unset here) and returns axios-shaped responses with fixtures.
import { AxiosResponse, Data, Params } from '@/services/api/http/types';
import { getFlattenedTranslations } from '@/utils/translation/getFlattenedTranslations';
import * as fx from '@/prototype/fixtures';
import { getTweaks, LATENCY_MS, RULE_FIELDS } from '@/prototype/tweaks/tweaks';

type Method = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
type Handler = (match: RegExpMatchArray, params: Params | undefined, data: Data | undefined) => unknown;

const NOT_FOUND = Symbol('not-found');

// Same document shape with every list emptied (e.g. { version, rules: [] }), for the "No rules yet" tweak.
const withEmptyLists = (value: unknown): unknown => {
    if (Array.isArray(value)) return [];
    if (value && typeof value === 'object') {
        return Object.fromEntries(Object.entries(value).map(([key, inner]) => [key, withEmptyLists(inner)]));
    }
    return value;
};
const SERVER_ERROR = Symbol('server-error');

const EMPTY_EXCLUSION_STATS = {
    globalExclusions: {}, inactiveProducts: {}, boostRules: {}, contextualGroupings: {},
    totalExcluded: 0, percentExcluded: 0, totalInactive: 0, percentInactive: 0, acceptablePercentExcludedThreshold: 50,
};

// Moves a started update to the step its elapsed time has reached; on completion it stamps the new date.
const advanceUpdate = () => {
    const { startedAt } = fx.updateRun;
    if (startedAt === null) return fx.systemStatus;
    const elapsed = Date.now() - startedAt;
    const [, overallStatus, message] = [...fx.UPDATE_STEPS].reverse().find(([at]) => elapsed >= at) ?? fx.UPDATE_STEPS[0];
    Object.assign(fx.systemStatus, { overallStatus, message });
    if (overallStatus === 'Completed') {
        fx.updateRun.startedAt = null;
        fx.systemStatus.lastGeneratorCompletion = new Date().toISOString();
    }
    return fx.systemStatus;
};

// Same for a started sales pull: queued, running, then finished with today's date.
const advanceSalesPull = () => {
    const { startedAt } = fx.salesRun;
    if (startedAt === null) return fx.salesExtraction;
    const elapsed = Date.now() - startedAt;
    if (elapsed < 2000) return { ...fx.salesExtraction, status: 'QueuedForOrchestration' };
    if (elapsed < 7000) return { ...fx.salesExtraction, status: 'Running' };
    fx.salesRun.startedAt = null;
    Object.assign(fx.salesExtraction, { status: 'Finished', numSalesPulled: 48352, numFailedMonths: 0, duration: 4, completedAt: new Date().toISOString() });
    return fx.salesExtraction;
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
    {
        method: 'GET', pattern: /v1\/core\/sites\/[^/]+\/personalizationSettings$/,
        handler: (_m, params) => {
            // Each rule slice asks for its own top-level keys through ?fields=a,b
            const fields = String(params?.fields ?? '').split(',').map((f) => f.trim()).filter(Boolean);
            const { ruleData, failRuleRequests } = getTweaks();
            const asksForRules = fields.some((field) => RULE_FIELDS.includes(field));
            if (asksForRules && failRuleRequests) return SERVER_ERROR;
            const body: Record<string, unknown> = {};
            fields.forEach((field) => {
                if (!(field in fx.personalizationSettings)) return;
                const value = fx.personalizationSettings[field];
                body[field] = ruleData === 'empty' && RULE_FIELDS.includes(field) ? withEmptyLists(value) : value;
            });
            return Object.keys(body).length > 0 ? body : NOT_FOUND;
        }
    },
    // Create (POST) and update (PATCH) both merge the sent top-level keys into the in-memory document.
    ...(['POST', 'PATCH'] as Array<Method>).map((method) => ({
        method, pattern: /v1\/core\/sites\/[^/]+\/personalizationSettings$/,
        handler: (_m: RegExpMatchArray, _p: Params | undefined, data: Data | undefined) => {
            Object.assign(fx.personalizationSettings, data as Record<string, unknown>);
            return { ...(data as Record<string, unknown>) };
        }
    })),
    { method: 'GET', pattern: /sites\/[^/]+\/categories$/, handler: () => fx.categories },
    { method: 'GET', pattern: /sites\/[^/]+\/status$/, handler: () => advanceUpdate() },
    { method: 'GET', pattern: /sites\/[^/]+\/exclusions$/, handler: () => (getTweaks().ruleData === 'empty' ? EMPTY_EXCLUSION_STATS : fx.exclusionStats) },
    { method: 'GET', pattern: /sites\/[^/]+\/recstats$/, handler: () => fx.overallStats },
    { method: 'GET', pattern: /sites\/[^/]+\/brands$/, handler: () => fx.brandList },
    {
        method: 'POST', pattern: /search\/search\.json$/,
        handler: (_m, params) => fx.searchProducts(String(params?.q ?? ''), Number(params?.resultsPerPage ?? 24)),
    },
    { method: 'GET', pattern: /sites\/[^/]+\/sales\/extract\/status$/, handler: () => advanceSalesPull() },
    { method: 'POST', pattern: /sites\/[^/]+\/sales\/extract\/start$/, handler: () => { fx.salesRun.startedAt = Date.now(); return {}; } },
    {
        method: 'POST', pattern: /sites\/[^/]+\/productLookup$/,
        handler: (_m, _p, data) => fx.productLookup(((data as { skus?: Array<string> })?.skus) ?? [])
    },
    { method: 'POST', pattern: /sites\/[^/]+\/(restart|update)$/, handler: () => { fx.updateRun.startedAt = Date.now(); advanceUpdate(); return {}; } },
    {
        method: 'POST', pattern: /sites\/[^/]+\/cancel$/,
        handler: () => {
            fx.updateRun.startedAt = null;
            Object.assign(fx.systemStatus, { overallStatus: 'CancelledByUser', message: 'Data Update Cancelled' });
            return {};
        }
    },
];

const statusText: Record<number, string> = { 200: 'OK', 404: 'Not Found', 500: 'Internal Server Error' };
const respond = (status: number, data: unknown) => ({ status, statusText: statusText[status], data, headers: {}, config: {} } as AxiosResponse);

export const handleMockRequest = async (method: Method, url: string, params?: Params, data?: Data): Promise<AxiosResponse> => {
    const [path, queryString = ''] = url.split('?');
    // Query-string parameters (e.g. search.json?q=…) are handed to the handlers along with the axios params.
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
