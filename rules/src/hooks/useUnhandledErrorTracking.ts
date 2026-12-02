import { useEffect } from 'react';
import { safeStringify } from '@/utils/object';
import { pushExceptionLog } from '@/utils/faro';
import { pushNewRelicExceptionLog } from '@/utils/newrelic';
import { trackUserFlowEvent } from '@/utils/userflow';
import { isBrowserExtensionError, isBrowserExtensionUrl } from '@/utils/browser-extension';

const BROWSER_EXTENSION_LOG_TAG = '[browser-extension] ';

export function useUnhandledErrorTracking() {
  useEffect(() => {

    const handleWindowError = (event: ErrorEvent) => {
      // eslint-disable-next-line no-console
      console.error(`${(event.error instanceof Error && isBrowserExtensionError(event.error)) || isBrowserExtensionUrl(event.filename) ? BROWSER_EXTENSION_LOG_TAG : ''}Uncaught/Global Error Captured:`, event.error?.message, event.error?.stack);

      const globalErrorContext = {
        category: 'UNCAUGHT_EXCEPTION_GLOBAL_ERROR',
        message: `Uncaught/Global Error Captured: ${event.error?.message?.slice(0, 4900) ?? event.message}`,
        stack: event.error?.stack?.slice(0, 4900),
      };

      pushExceptionLog(event.error, globalErrorContext);
      pushNewRelicExceptionLog(event.error, globalErrorContext);

      if ((event.error instanceof Error && isBrowserExtensionError(event.error)) || isBrowserExtensionUrl(event.filename)) return;

      trackUserFlowEvent('uncaught_excpetion', {
        errorMessage: event.error?.message?.slice(0, 4900) ?? event.message,
        stack: event.error?.stack?.slice(0, 4900),
      });
    };

    const handleUnhandledRejection = (event: PromiseRejectionEvent) => {
      // eslint-disable-next-line no-console
      console.error(`${event.reason instanceof Error && isBrowserExtensionError(event.reason) ? BROWSER_EXTENSION_LOG_TAG : ''}Unhandled promise rejection captured:`, event.reason?.message, event.reason?.stack);

      const rejectionContext = {
        category: 'EXCEPTION_UNHANDLED_REJECTION',
        message: `Unhandled promise rejection captured: ${event.reason?.message?.slice(0, 4900) || safeStringify(event.reason).slice(0, 4900)}`,
        stack: event.reason?.stack?.slice(0, 4900),
      };

      pushExceptionLog(event.reason, rejectionContext);
      pushNewRelicExceptionLog(event.reason, rejectionContext);

      if (event.reason instanceof Error && isBrowserExtensionError(event.reason)) return;

      trackUserFlowEvent('unhandled_rejection', {
        message: event.reason?.message?.slice(0, 4900) || safeStringify(event.reason).slice(0, 4900),
        stack: event.reason?.stack?.slice(0, 4900),
      });
    };

    window.addEventListener('error', handleWindowError);
    window.addEventListener('unhandledrejection', handleUnhandledRejection);

    return () => {
      window.removeEventListener('error', handleWindowError);
      window.removeEventListener('unhandledrejection', handleUnhandledRejection);
    };

  }, []);
}
