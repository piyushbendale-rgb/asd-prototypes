import { logFaroDebug } from '@/utils/faro/debug';
import { safeSanitizeUrlForFaro } from '@/utils/faro/masking';
import { isBrowserExtensionUrl, isBrowserExtensionError } from '@/utils/browser-extension';
import { initializeFaro, FetchTransport, LogLevel, TransportItemType, ConsoleInstrumentation, getWebInstrumentations, type ExceptionEvent } from '@grafana/faro-web-sdk';

let faroInitialized = false;
const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;

// A captured console.error is thrown where console.error was called, so its own frames are ours;
// the stack it printed (e.g. useUnhandledErrorTracking logging an extension's rejection) is only in `value`.
const isBrowserExtensionException = ({ value, stacktrace }: ExceptionEvent): boolean =>
  isBrowserExtensionUrl(stacktrace?.frames[0]?.filename ?? '')
  || (value.startsWith(ConsoleInstrumentation.consoleErrorPrefix) && isBrowserExtensionError({ name: '', message: '', stack: value }));

export const initFaro = (appName: string, version: string, environment: string, faroServerUrl: string, apiKey: string, enableTracking: string) => {
  if (typeof window === 'undefined' || faroInitialized || enableTracking !== 'true') return;
  faroInitialized = true;

  initializeFaro({
    app: { name: appName, version, environment },
    instrumentations: [
      ...getWebInstrumentations({
        enablePerformanceInstrumentation: false,
      }),
    ],
    consoleInstrumentation: {
      disabledLevels: [LogLevel.INFO, LogLevel.DEBUG, LogLevel.TRACE, LogLevel.WARN, LogLevel.LOG],
    },
    transports: [
      new FetchTransport({
        url: faroServerUrl,
        apiKey
      }),
    ],
    sessionTracking: {
      session: {
        attributes: {
          timezone,
        }
      }
    },
    // Faro stamps the page URL onto every signal it sends -- logs, errors, events and
    // measurements alike -- and that metadata never passes through the audit sanitizer.
    // Without this the query string of a page such as /signup-confirm?token=... would be
    // reported verbatim on signals the app never explicitly logged.
    beforeSend: (item) => {
      if (item.meta.page?.url) {
        item.meta.page.url = safeSanitizeUrlForFaro(item.meta.page.url) as string;
      }

      if (item.type === TransportItemType.EXCEPTION && 'value' in item.payload && isBrowserExtensionException(item.payload)) {
        logFaroDebug('beforeSend dropped (browser extension)', item);
        return null;
      }

      // Reports every signal on its way to the transport, whatever its type and whether or
      // not anything was masked, so `debug-farologs` shows the full picture of what Faro
      // sends rather than only the items this hook happened to change.
      logFaroDebug('beforeSend', item);

      return item;
    },
  });

  // eslint-disable-next-line no-console
  console.info(`[Faro] Initialized: ${enableTracking} ${appName} (${environment})`);
};

export const isFaroReady = () => typeof window !== 'undefined' && faroInitialized;
