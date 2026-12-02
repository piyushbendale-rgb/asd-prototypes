const isUrlParamsAvailable = typeof window !== 'undefined' && window.location.search;
const isUrlPathAvailable = typeof window !== 'undefined' && window.location;
export const getParamFromURL = (param: string) => {
    if (!isUrlParamsAvailable) return null;

    try {
        const urlParams = new URLSearchParams(window.location.search);
        return urlParams.get(param);
    } catch (error) {
        // eslint-disable-next-line no-console
        console.error('Error retrieving url search parameters :', error);
        return null;
    }
};

export const getUrlSearchParams = (): { key: string, value: string }[] => {
    if (!isUrlParamsAvailable) return [];

    try {
        const params: { key: string, value: string }[] = [];
        const urlParams = new URLSearchParams(window.location.search);
        urlParams.forEach((value, key) => params.push({ key, value }));
        return params;
    } catch (error) {
        // eslint-disable-next-line no-console
        console.error('Error retrieving url search parameters :', error);
        return [];
    }
};

export const isUrlExist = (path: string): boolean | null => {
    if (!isUrlPathAvailable) return null;
    return window.location.pathname.includes(path) || false;
};

export const updateUrlParams = (
    paramsToAdd: { [key: string]: string } = {},
    paramsToRemove: { param: string, value?: string }[] = []
) => {
    const urlObj = new URL(window.location.href);
    //remove params
    paramsToRemove.forEach(({ param, value }) => urlObj.searchParams.delete(param, value));
    //add params
    Object.entries(paramsToAdd).forEach(([key, value]) => urlObj.searchParams.append(key, encodeURIComponent(value)));
    return urlObj.searchParams.toString();
};

export const isAbsoluteUrl = (url: string) => {
    const protocolPattern = /^(?:(?:[a-zA-Z]+:)?\/\/)/;
    const domainPattern = /^(?:[a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}(?:\/|$)/;
    return protocolPattern.test(url) || domainPattern.test(url);
};

export const getBaseUrlFromWebsiteDomain = (websiteDomain: string) => {
    const lastIndex = websiteDomain.lastIndexOf('-');
    websiteDomain = websiteDomain ?? '';

    if (lastIndex !== -1 && lastIndex > websiteDomain.lastIndexOf('.')) {
        websiteDomain = websiteDomain.substring(0, lastIndex);
    }

    return `https://${websiteDomain}`;
};

export const convertRelativeUrlToAbsolute = (url: string = '', websiteDomain: string = '') => {
    return isAbsoluteUrl(url)
        ? url
        : getBaseUrlFromWebsiteDomain(websiteDomain) + (url.startsWith('/') ? url : '/' + url);
};

// TODO: Merge urlReplaceFirstSubdomain and prependSubdomain into a generic function
// with params for action (prepend | append | replace) and position
export const urlReplaceFirstSubdomain = (url: string, newSubdomain: string) => {
    return url.replace(/^(https?:\/\/)([^.]+)(\..+)/, `$1${newSubdomain}$3`);
};

export const prependSubdomain = (url: string, subdomain: string): string => {
    const u = new URL(url);
    u.hostname = `${subdomain}.${u.hostname}`;
    return u.toString();
};

/**
 * Accept only in-app path redirects like /dashboard?tab=a#x.
 * Also cleans same-origin absolute URLs into relative paths.
 * Rejects external/protocol-relative URLs and malformed values.
 */
export const getSafeCallbackPath = (callbackUrl?: string | null, origin?: string): string => {
    if (!callbackUrl) return '/';

    let decodedCallbackUrl: string;
    try {
        decodedCallbackUrl = decodeURIComponent(callbackUrl);
    } catch {
        return '/';
    }

    // Allow same-origin absolute URLs by converting them to path-only values.
    if (isAbsoluteUrl(decodedCallbackUrl)) {
        try {
            const baseOrigin = origin || (typeof window !== 'undefined' ? window.location.origin : '');
            if (!baseOrigin) return '/';

            const absoluteUrl = new URL(decodedCallbackUrl);
            if (absoluteUrl.origin !== baseOrigin) return '/';

            return `${absoluteUrl.pathname}${absoluteUrl.search}${absoluteUrl.hash}`;
        } catch {
            return '/';
        }
    }

    if (!decodedCallbackUrl.startsWith('/')) return '/';
    if (decodedCallbackUrl.startsWith('//')) return '/';
    if (decodedCallbackUrl.startsWith('/\\')) return '/';

    return decodedCallbackUrl;
};

export const URL_REGEX: RegExp = new RegExp(
    '^' +
    '(https?|ftps?|s3):\\/\\/' + // protocol
    '(?:[^\\/\\?\\#@\\s]+@)?' + // optional userinfo: user:pass@ or user@
    '(' +
    'localhost' + // localhost
    '|(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)' + // IPv4
    '|\\[(?:' + // IPv6, bracketed
    '(?:[0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}' +
    '|(?:[0-9a-fA-F]{1,4}:){1,7}:' +
    '|(?:[0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}' +
    '|(?:[0-9a-fA-F]{1,4}:){1,5}(?::[0-9a-fA-F]{1,4}){1,2}' +
    '|(?:[0-9a-fA-F]{1,4}:){1,4}(?::[0-9a-fA-F]{1,4}){1,3}' +
    '|(?:[0-9a-fA-F]{1,4}:){1,3}(?::[0-9a-fA-F]{1,4}){1,4}' +
    '|(?:[0-9a-fA-F]{1,4}:){1,2}(?::[0-9a-fA-F]{1,4}){1,5}' +
    '|[0-9a-fA-F]{1,4}:(?:(?::[0-9a-fA-F]{1,4}){1,6})' +
    '|:(?:(?::[0-9a-fA-F]{1,4}){1,7}|:)' +
    '|fe80:(?::[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]+' +
    '|::(?:ffff(?::0{1,4})?:)?(?:(?:25[0-5]|2[0-4][0-9]|1?[0-9]{1,2})\\.){3}(?:25[0-5]|2[0-4][0-9]|1?[0-9]{1,2})' +
    '|(?:[0-9a-fA-F]{1,4}:){1,4}:(?:(?:25[0-5]|2[0-4][0-9]|1?[0-9]{1,2})\\.){3}(?:25[0-5]|2[0-4][0-9]|1?[0-9]{1,2})' +
    ')\\]' +
    '|(?:[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?\\.)+(?!\\d+$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])' + // domain; TLD allows punycode (xn--) but can't be all-digits
    '|[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?' + // bare single-label host (e.g. S3/FTP bucket names)
    ')' +
    '(?::(?:6553[0-5]|655[0-2][0-9]|65[0-4][0-9]{2}|6[0-4][0-9]{3}|[1-5][0-9]{4}|[1-9][0-9]{0,3}))?' + // port 1-65535
    '(\\/[a-zA-Z0-9_.~%\\-\\/()]*)?' + // path, allows parentheses
    '(\\?[^=&#\\s<>]+=[^&#\\s<>]*(?:&[^=&#\\s<>]+=[^&#\\s<>]*)*)?' + // strict query: key=value pairs only, no < >
    '(#[a-zA-Z0-9_.~%\\-]*)?' + // fragment
    '$'
);

export const validateURL = (url: string): boolean => {
    try {
        if (!URL.canParse(url)) {
            return false;
        }

        return URL_REGEX.test(url);
    } catch {
        return false;
    }
};
