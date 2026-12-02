import { capitalizeString } from '@/utils/string';
import { trackChurnZeroEvent } from '@/utils/churnzero';
import { AxiosError, AxiosResponse } from '@/services/api/http/types';

// Path segments that are record identifiers (numeric ids, UUIDs, 24-char hex
// object ids). Dropped from generated event names so the name stays stable
// across records instead of creating one event per id.
const DYNAMIC_SEGMENT = /^(\d+|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}|[0-9a-f]{24})$/i;

// Path segments that only route the request (`/api`, `/v1/core`, `/tmp`, API
// versions) and say nothing about the feature.
const TRANSPORT_SEGMENT = /^(api|core|tmp|v\d+)$/i;

// Athos site ids are "at" + 4 characters (e.g. at69mf).
const SITE_ID = /^at[a-z0-9]{4}$/i;

const METHOD_VERB: Record<string, string> = {
    POST: 'Create',
    PUT: 'Update',
    PATCH: 'Update',
    DELETE: 'Delete',
};

// Picks the path segments that describe the feature. Site-scoped paths start
// after the site id (/v1/core/sites/{siteId}/redirects, /api/{siteId}/badges).
// PUT, PATCH and DELETE address one record, e.g. /redirects/test-2c: whatever
// follows the collection is that record's id, whatever its shape, so only its
// `:action` is kept (/experiments/9/:terminate). POSTs keep their path, which
// is where actions such as /copy live.
const featureSegments = (segments: Array<string>, method: string): Array<string> => {
    const siteIndex = segments.findIndex((segment) => SITE_ID.test(segment));
    if (siteIndex === -1) return segments;
    if (method === 'POST') return segments.slice(siteIndex + 1);

    // PUT /v1/core/sites/{siteId} updates the site itself.
    const [collection = 'site', ...recordPath] = segments.slice(siteIndex + 1);
    const actions = recordPath
        .filter((segment) => segment.includes(':'))
        .map((segment) => segment.slice(segment.indexOf(':')));

    return [collection, ...actions];
};

// Builds a ChurnZero event name from the request method + path, e.g.
//   POST   /v1/core/sites/{siteId}/internalIps           -> API Create Internalips
//   PUT    /v1/core/sites/{siteId}/redirects/test-2c     -> API Update Redirects
//   POST   /v1/core/sites/{siteId}/redirects:batchCreate -> API Create Redirects Batchcreate
//   DELETE /v1/core/sites/{siteId}/exactMatches/123 (failed) -> API Delete Exactmatches
//   POST   /api/externalauthorizations/verify            -> API Create Externalauthorizations Verify
const buildEventName = (url: string | undefined, method: string, isError: boolean): string => {
    let path = '';
    try {
        path = new URL(url ?? '', window.location.origin).pathname;
    } catch {
        path = (url ?? '').split('?')[0];
    }

    const segments = featureSegments(path.split('/').filter(Boolean), method)
        .flatMap((segment) => segment.split(':')) // custom methods, e.g. redirects:batchCreate
        .filter((segment) => !DYNAMIC_SEGMENT.test(segment))
        .filter((segment) => !TRANSPORT_SEGMENT.test(segment))
        .flatMap((segment) => segment.split(/[^a-zA-Z0-9]+/)) // e.g. generate-token
        .filter(Boolean)
        .map((segment) => capitalizeString(segment));

    const base = ['API', METHOD_VERB[method] ?? 'Update', ...segments].join(' ');
    return isError ? `${base} Error` : base;
};

// API path substrings excluded from ChurnZero event tracking. Any request whose
// URL contains one of these is skipped — use for high-frequency / low-value
// endpoints (polling, logs, status, telemetry) that would create event noise.
// Matched as a case-insensitive substring against the URL path (query stripped).
const EXCLUDED_API_PATHS: string[] = [
    '/indexing/logs',     // indexing log polling (e.g. API Create Indexing Logs)
    '/data-sync',         // data-sync status polling
    '/search/search.json', // product search reads (e.g. API Create Search Search Json)
];

const isExcluded = (url: string | undefined): boolean => {
    const path = (url ?? '').split('?')[0].toLowerCase();
    return EXCLUDED_API_PATHS.some((excluded) => path.includes(excluded.toLowerCase()));
};

export const responseChurnZeroAudit = {
    handle: (response: AxiosResponse) => {
        const method = response.config.method?.toUpperCase();

        if (!method || method === 'GET') return; // Skip GET requests
        if (isExcluded(response.config.url)) return; // Skip excluded endpoints

        // Send the event name only, no payload.
        trackChurnZeroEvent(buildEventName(response.config.url, method, false));
    }
};

export const responseErrorChurnZeroAudit = {
    handle: (error: AxiosError) => {
        const method = error.config?.method?.toUpperCase();

        if (!method || method === 'GET') return; // Skip GET requests
        if (isExcluded(error.config?.url)) return; // Skip excluded endpoints

        // Send the event name only, no payload. 
        // A failed request still indicates that the user attempted the action.
        //TODO: Cleanup this function later
        trackChurnZeroEvent(buildEventName(error.config?.url, method, false));
    }
};
