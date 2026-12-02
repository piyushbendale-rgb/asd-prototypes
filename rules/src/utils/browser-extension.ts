// Faro already provides the stack parser needed here, so reuse it rather than adding another SDK.
import { getStackFramesFromError } from '@grafana/faro-web-sdk';

const BROWSER_EXTENSION_PATTERN = /^(chrome|moz|safari-web)-extension:\/\//;

export const isBrowserExtensionUrl = (url: string): boolean => BROWSER_EXTENSION_PATTERN.test(url);

// Only the top frame, where the error was thrown: an extension that wraps fetch or Redux dispatch
// also appears lower in the stack of our own bugs, and those must still be reported.
export const isBrowserExtensionError = (error: Error): boolean => isBrowserExtensionUrl(getStackFramesFromError(error)[0]?.filename ?? '');
