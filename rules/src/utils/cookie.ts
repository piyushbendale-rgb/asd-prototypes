const isDocumentAvailable = typeof window !== 'undefined' && window.document;

export type CookieOptions = {
    expires?: string;
    daysToExpire?: number;
    path?: string;
    domain?: string;
    secure?: boolean;
    httpOnly?: boolean;
    sameSite?: 'Strict' | 'Lax' | 'None';
}

// Function to get a cookie by name
export const getCookie = (name: string): string | null => {
    if (!isDocumentAvailable) return null;

    const cookies = document.cookie.split(';');
    for (const cookie of cookies) {
        const [cookieName, cookieValue] = cookie.trim().split('=');
        if (cookieName === name) {
            return decodeURIComponent(cookieValue);
        }
    }
    return null;
};

// Function to set a cookie with options
export const setCookie = (name: string, value: string, options: CookieOptions = {}): void => {
    if (!isDocumentAvailable) return;

    const {
        expires = null,
        daysToExpire = null,
        path = '/',
        domain = '',
        secure = false,
        httpOnly = false,
        sameSite
    } = options;

    let cookieValue = encodeURIComponent(value);

    if (expires) {
        cookieValue += `; expires=${expires}`;
    }

    if (daysToExpire !== null) {
        const expirationDate = new Date();
        expirationDate.setDate(expirationDate.getDate() + daysToExpire);
        cookieValue += `; expires=${expirationDate.toUTCString()}`;
    }

    if (path) {
        cookieValue += `; path=${path}`;
    }

    if (domain) {
        cookieValue += `; domain=${domain}`;
    }

    if (secure) {
        cookieValue += '; secure';
    }

    if (httpOnly) {
        cookieValue += '; HttpOnly';
    }

    if (sameSite) {
        cookieValue += `; SameSite=${sameSite}`;
    }

    // console.log('Setting cookie:', `${name}=${cookieValue}`);
    document.cookie = `${name}=${cookieValue}`;
};

// Function to remove a cookie
export const removeCookie = (name: string): void => {
    if (!isDocumentAvailable) return;

    const hostnameParts = location.hostname.split('.');
    const possibleDomains: string[] = [];

    for (let i = 0; i < hostnameParts.length - 1; i++) {
        possibleDomains.push(hostnameParts.slice(i).join('.'));
    }

    const paths = ['/', location.pathname];

    possibleDomains.forEach(domain => {
        paths.forEach(path => {
            document.cookie = `${name}=; Max-Age=0; path=${path}; domain=${domain}`;
        });
    });

    paths.forEach(path => {
        document.cookie = `${name}=; Max-Age=0; path=${path}`;
    });
};

// Function to check if a cookie exists
export const hasCookie = (name: string): boolean | void => {
    if (!isDocumentAvailable) return;

    return document.cookie.split(';').some(cookie => {
        const [cookieName] = cookie.trim().split('=');
        return cookieName === name;
    });
};

// Function to clear all cookies
export const clearAllCookies = (): void => {
    if (!isDocumentAvailable) return;

    // Split the current hostname into parts, e.g., ['smc', 'dev', 'searchspring', 'io']
    const hostnameParts = location.hostname.split('.');

    const possibleDomains: string[] = [];

    // Generate all parent domain combinations, e.g.,
    // ['dev.searchspring.io', 'searchspring.io']
    for (let i = 0; i < hostnameParts.length - 1; i++) {
        possibleDomains.push(hostnameParts.slice(i).join('.'));
    }

    // Define paths to try clearing cookies from
    // '/' is the most common, also include the current page path as fallback
    const paths = ['/', location.pathname];

    // Loop through all cookies accessible from JavaScript
    document.cookie.split(';').forEach(cookie => {
        const [cookieName] = cookie.trim().split('=');

        // Attempt to clear the cookie across all possible parent domains and paths
        possibleDomains.forEach(domain => {
            paths.forEach(path => {
                // Set cookie with same name, expired, for domain + path
                document.cookie = `${cookieName}=; Max-Age=0; path=${path}; domain=${domain}`;
            });
        });

        // Also try clearing it without specifying domain (defaults to current domain)
        paths.forEach(path => {
            document.cookie = `${cookieName}=; Max-Age=0; path=${path}`;
        });
    });
};

