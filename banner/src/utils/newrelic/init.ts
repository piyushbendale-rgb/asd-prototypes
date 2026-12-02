import { logNewRelicDebug } from '@/utils/newrelic/debug';
import { isBrowserExtensionError } from '@/utils/browser-extension';
import { NEW_RELIC_OBFUSCATE_RULES } from '@/utils/newrelic/masking';
import type { BrowserAgent } from '@newrelic/browser-agent/loaders/browser-agent';

let agent: BrowserAgent | null = null;
let initializing = false;
let pendingUserId: string | null = null;
let pendingAttributes: Record<string, string | number | boolean> = {};
const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;

/**
 * Ties every browser event on the page to the signed-in user in the New Relic UI.
 *
 * The identity is remembered here rather than pushed straight at the agent because sign-in
 * usually resolves before the agent's dynamic import does. Without the replay below, an
 * identity set during that window would be dropped for the whole session: `enduser.id` would
 * be missing from the agent's own auto-captured errors and page views, even though our helper
 * logs still carry `userId` from the base context.
 *
 * `null` clears the identity, which is what the agent's `setUserId` documents for sign-out.
 */
export const setNewRelicUserId = (userId: string | null) => {
  pendingUserId = userId;
  agent?.setUserId(userId);
};

// Attributes on every event the agent sends; replayed for the same reason as the identity above.
export const setNewRelicCustomAttributes = (attributes: Record<string, string | number | boolean>) => {
  pendingAttributes = { ...pendingAttributes, ...attributes };
  Object.entries(attributes).forEach(([name, value]) => agent?.setCustomAttribute(name, value));
};

export type NewRelicOptions = {
  version: string;
  environment: string;
  licenseKey: string;
  applicationId: string;
  accountId: string;
  trustKey: string;
  agentId: string;
  beacon: string;
  faroServerUrl: string;
  enableTracking: string;
};

/**
 * Boots the New Relic Browser agent.
 *
 * The agent reads browser globals (`window`, `navigator`) at *module* scope and throws
 * outright under Node, so it must never be evaluated in the Next.js server bundle.
 * Hence the dynamic import behind the `window` guard: a static top-level import here
 * would crash SSR of every page, since `_app` renders on the server.
 *
 * Consequence: the agent becomes ready a tick or two after this returns, so signals
 * pushed during that window are dropped. All current call sites (API audit logs, user
 * context, error boundary) fire well after mount, so this is not a practical gap.
 */
export const initNewRelic = (options: NewRelicOptions) => {
  const {
     version, 
     environment, 
     licenseKey, 
     applicationId, 
     accountId, 
     trustKey, 
     agentId, 
     beacon, 
     faroServerUrl, 
     enableTracking } = options;

  if (typeof window === 'undefined' || agent || initializing || enableTracking !== 'true') return;
  initializing = true;

  import('@newrelic/browser-agent/loaders/browser-agent')
    .then(({ BrowserAgent: NewRelicBrowserAgent }) => {
      agent = new NewRelicBrowserAgent({
        init: {
          logging: { enabled: true },
          distributed_tracing: { enabled: false },
          privacy: { cookies_enabled: true },
          // Keep the agent from recording its own beacon calls and Faro's collector posts as AJAX.
          ajax: { deny_list: [beacon, faroServerUrl] },
          obfuscate: NEW_RELIC_OBFUSCATE_RULES,
        },
        info: {
          beacon,
          errorBeacon: beacon,
          licenseKey,
          applicationID: applicationId,
          sa: 1,
        },
        loader_config: {
          accountID: accountId,
          trustKey,
          agentID: agentId,
          licenseKey,
          applicationID: applicationId,
        },
      });

      // Replays an identity and attributes that were set while the import above was still in flight.
      if (pendingUserId !== null) agent.setUserId(pendingUserId);
      Object.entries(pendingAttributes).forEach(([name, value]) => agent?.setCustomAttribute(name, value));

      agent.setApplicationVersion(version);
      agent.setCustomAttribute('environment', environment);
      agent.setCustomAttribute('timezone', timezone);

      agent.setErrorHandler((error) => {
        if (!(error instanceof Error) || !isBrowserExtensionError(error)) return false;
        logNewRelicDebug('setErrorHandler dropped (browser extension)', error);
        return true;
      });

      // eslint-disable-next-line no-console
      console.info(`[NewRelic] Initialized: ${enableTracking} (${environment})`);
    })
    .catch((err) => {
      initializing = false;
      // eslint-disable-next-line no-console
      console.warn('[NewRelic] Failed to initialize:', err);
    });
};

export const isNewRelicReady = () => typeof window !== 'undefined' && agent !== null;

export const getNewRelicAgent = () => agent;
