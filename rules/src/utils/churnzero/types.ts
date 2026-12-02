// ChurnZero is loaded as a global command queue by the loader snippet in
// `_document.tsx`: `window.ChurnZero = window.ChurnZero || []`. Commands are
// issued by pushing argument arrays, e.g. `window.ChurnZero.push(['trackEvent', name])`.
declare global {
  export interface Window {
    ChurnZero?: Array<Array<unknown>> | { push?: (_command: Array<unknown>) => unknown; verify?: () => void };
  }
}

export {};
