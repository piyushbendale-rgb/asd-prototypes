import { hashPiiValue } from '@/utils/pii';

// Shared masking policy for everything that reaches Faro.
//
// This module is imported both by the API audit interceptor, which masks request and
// response payloads, and by Faro init, which masks the page URL the SDK attaches to every
// signal. It deliberately imports nothing from '@/utils/faro': that barrel re-exports
// init.ts, so importing it here would close an import cycle.

export const FARO_DEFAULT_EXCLUDED_PROPERTIES = [
    'password',
    'accesstoken',
    'accesstokensecret',
    'tokensecret',
    'authtoken',
    'refreshtoken',
    'tokentype',
    'token',
    'idtoken',
    'authorization',
    'cookie',
    'set-cookie',
    'clientsecret',
    'consumerkey',
    'consumer_key',
    'oauthconsumerkey',
    'oauth_consumer_key',
    'consumersecret',
    'consumer_secret',
    'access_token',
    'access_token_secret',
    'refresh_token',
    'token_type',
    'id_token',
    'interserviceauthhash',
    'inter_service_auth_hash',
    'appkey',
    'secretkey',
    'shopifyelevatedtoken',
    'newpassword',
    // Boost API session header, and the Shopify storefront token kept in store configurations.
    'authenticationtoken',
    'storefronttoken',
    // Credential logins (Feeds, ExternalAuthorization). `newUsername` is the anti-autofill
    // rename the connector forms use, and they spread their form data into the request, so
    // both spellings travel together and both are dropped. These are opaque, case-sensitive
    // credential values, so hashing them would risk merging distinct logins under one
    // identity; there is no audit value in them that `userId` does not already provide.
    'username',
    'newusername',
    // MFA material (dto/auth-mfa-details.ts, models/AuthMfaDetails.ts). The one-time code
    // plus the Keycloak flow state that a replay would need to complete an authentication.
    // `mfaState` is the object wrapping the rest, redacted whole. `clientId` also carries
    // the BigCommerce feed login, which big-commerce-etl/action.ts sends under that key.
    // `mfaRequired`, `mfaType` and `mfa_types` are deliberately absent: they are flags and
    // enums that make the auth logs readable and reveal no credential.
    'otp',
    'sessioncode',
    'execution',
    'tabid',
    'kcstate',
    'mfastate',
    'clientid',
    // Shopify OAuth callback params on the connector pages (?state=…&hmac=…&session=…). No API
    // payload uses these names. `code` is deliberately absent: it is a product SKU in campaigns
    // and search results and a Magento store code, so redacting it would blank those audit logs.
    'state',
    'hmac',
    'session',
    // Personal details, all from the User / UserManagement models. They carry no audit
    // value, so they are dropped outright rather than pseudonymised.
    // `subdivision` is deliberately absent: Campaign geo-targeting locations use that key
    // too, so redacting it would blank out merchandising audit logs.
    'firstname',
    'lastname',
    'companyname',
    'phonenumber',
    'addressline1',
    'addressline2',
    'city',
    'postalcode',
    // Audit fields that carry the acting user's email or name (StoreConfiguration,
    // ExtractorSizes, TransformerSizes, the website DTO, DataSyncFeed).
    'createdby',
    'updatedby',
    'validationrequestedby',
];

// Identifiers are pseudonymised rather than dropped, so an audit trail can still
// be followed per user without the plaintext value reaching Faro. Only `email` qualifies:
// it exists on User / UserManagement, and it is the one identifier whose identity
// semantics are case-insensitive, which is what makes a normalized hash safe.
// Deliberately excludes generic fields such as `name`, which almost always carries a
// non-personal label (campaign name, site name, profile name, feed name).
export const FARO_HASHED_PROPERTIES = [
    'email',
];

// The pre-authentication endpoints, the only ones where a hashed email earns its keep. No
// `userId` exists yet on these, so the email is the only thing tying a sequence of attempts
// to one person, which is what makes a failed sign-in burst or a reset loop diagnosable.
// Every authenticated request already carries `userId` in the Faro base context, so there
// the email adds nothing and is redacted like the rest of the personal details.
// `/change-password` is the console page the reset link opens: the backend puts the email in
// its query string (?email=…&token=…), so the page URL is hashed like the pre-auth bodies.
export const FARO_EMAIL_HASHED_ENDPOINTS = [
    '/user/signin',
    '/user/signup-request',
    '/user/reset-password',
    '/change-password',
];

export const REDACTED_MASK = '[REDACTED]';

// A value redacted by an earlier pass stays redacted, rather than becoming the hash of "[REDACTED]".
const hashUnlessRedacted = (value: string): string => {
    return value === REDACTED_MASK ? value : hashPiiValue(value);
};

export const logDevelopmentOnly = (message: string, error: unknown) => {
    const logger = (globalThis as { ['console']?: { error?: (..._args: unknown[]) => void } })['console'];
    logger?.error?.(message, error);
};

export const normalizeFieldName = (field: string): string => {
    return field.toLowerCase().replace(/[^a-z0-9]/g, '');
};

const isEmailHashedEndpoint = (url: unknown): boolean => {
    if (typeof url !== 'string') return false;

    const path = url.split('?')[0].replace(/\/+$/, '');

    return FARO_EMAIL_HASHED_ENDPOINTS.some((endpoint) => path.endsWith(endpoint));
};

// Builds the field sets for one request. `email` sits in exactly one of them: hashed on the
// pre-auth endpoints, redacted everywhere else. It can never be in both, because
// maskFieldsDeep checks redaction first and would otherwise never reach the hashing branch.
// With no url -- a page URL, or any caller without request context -- the safe default
// applies and the email is redacted.
export const buildMaskingFields = (url?: unknown) => {
    const excludedFields = new Set(FARO_DEFAULT_EXCLUDED_PROPERTIES.map((field) => normalizeFieldName(field)));
    const hashedFields = new Set<string>();
    const shouldHashEmail = isEmailHashedEndpoint(url);

    FARO_HASHED_PROPERTIES.forEach((field) => {
        const normalizedField = normalizeFieldName(field);

        if (shouldHashEmail) {
            hashedFields.add(normalizedField);
        } else {
            excludedFields.add(normalizedField);
        }
    });

    return { excludedFields, hashedFields };
};

const safeDecodeUriComponent = (value: string): string => {
    try {
        return decodeURIComponent(value);
    } catch {
        return value;
    }
};

// Applies the same redact/hash rules to query parameters that maskFieldsDeep applies to
// payload fields, so a value is treated identically whether it travels in the body or the
// URL. Parameters are rewritten in place, leaving the path, the parameter order and every
// untouched value exactly as they were.
const maskQueryParameters = (
    query: string,
    excludedFields: Set<string>,
    hashedFields: Set<string>,
): string => {
    return query
        .split('&')
        .map((pair) => {
            if (pair.length === 0) return pair;

            const separator = pair.indexOf('=');
            if (separator === -1) return pair;

            const rawKey = pair.slice(0, separator);
            const normalizedKey = normalizeFieldName(safeDecodeUriComponent(rawKey));

            if (excludedFields.has(normalizedKey)) {
                return `${rawKey}=${REDACTED_MASK}`;
            }

            if (hashedFields.has(normalizedKey)) {
                return `${rawKey}=${hashUnlessRedacted(safeDecodeUriComponent(pair.slice(separator + 1)))}`;
            }

            return pair;
        })
        .join('&');
};

// Sanitizes the query string of a request or page URL. Relative and absolute URLs are both
// handled, and the fragment is preserved. On failure the query is dropped entirely rather
// than logged unmasked.
export const safeSanitizeUrlForFaro = (url: unknown): unknown => {
    if (typeof url !== 'string') return url;

    const queryStart = url.indexOf('?');
    if (queryStart === -1) return url;

    const path = url.slice(0, queryStart);

    try {
        const remainder = url.slice(queryStart + 1);
        const fragmentStart = remainder.indexOf('#');
        const query = fragmentStart === -1 ? remainder : remainder.slice(0, fragmentStart);
        const fragment = fragmentStart === -1 ? '' : remainder.slice(fragmentStart);

        // An email in a query string is hashed only when the URL itself is one of
        // FARO_EMAIL_HASHED_ENDPOINTS (the reset link's /change-password page); everywhere else it is redacted.
        const { excludedFields, hashedFields } = buildMaskingFields(url);

        return `${path}?${maskQueryParameters(query, excludedFields, hashedFields)}${fragment}`;
    } catch (error) {
        logDevelopmentOnly('[FARO AUDIT] Failed to sanitize url', error);
        return path;
    }
};

const isObjectRecord = (value: unknown): value is Record<string, unknown> => {
    return typeof value === 'object' && value !== null && !Array.isArray(value);
};

const parseJsonStringIfNeeded = (value: unknown): unknown => {
    if (typeof value !== 'string') {
        return value;
    }

    try {
        return JSON.parse(value);
    } catch {
        return value;
    }
};

const tryMaskStringifiedJson = (
    value: string,
    excludedFields: Set<string>,
    hashedFields: Set<string>,
): string => {
    try {
        const parsed = JSON.parse(value);
        if (typeof parsed === 'string') {
            return tryMaskStringifiedJson(parsed, excludedFields, hashedFields);
        }

        if (!isObjectRecord(parsed) && !Array.isArray(parsed)) {
            return value;
        }

        return JSON.stringify(maskFieldsDeep(parsed, excludedFields, hashedFields));
    } catch {
        return value;
    }
};

// Hashes the value of an identity field. Anything that is not a string (or an
// array of them) cannot be pseudonymised meaningfully, so it is redacted instead.
const hashFieldValue = (value: unknown): unknown => {
    if (typeof value === 'string') {
        return hashUnlessRedacted(value);
    }

    if (Array.isArray(value)) {
        return value.map((item) => hashFieldValue(item));
    }

    if (value === null || value === undefined) {
        return value;
    }

    return REDACTED_MASK;
};

const maskFieldsDeep = (
    value: unknown,
    excludedFields: Set<string>,
    hashedFields: Set<string>,
): unknown => {
    if (Array.isArray(value)) {
        return value.map((item) => maskFieldsDeep(item, excludedFields, hashedFields));
    }

    if (!isObjectRecord(value)) {
        if (typeof value === 'string') {
            return tryMaskStringifiedJson(value, excludedFields, hashedFields);
        }

        return value;
    }

    return Object.entries(value).reduce<Record<string, unknown>>((accumulator, [key, nestedValue]) => {
        // Redaction stays the first and final word on a field; hashing is a parallel
        // path that only sees fields redaction did not already claim.
        if (excludedFields.has(normalizeFieldName(key))) {
            accumulator[key] = REDACTED_MASK;
            return accumulator;
        }

        if (hashedFields.has(normalizeFieldName(key))) {
            accumulator[key] = hashFieldValue(nestedValue);
            return accumulator;
        }

        accumulator[key] = maskFieldsDeep(nestedValue, excludedFields, hashedFields);
        return accumulator;
    }, {});
};

// `url` decides how `email` is treated: hashed on the three pre-auth endpoints, redacted on
// every other request. A call's request and response payloads share the same url, so both
// sides of one exchange are always masked the same way.
export const safeSerializePayloadForFaro = (
    payload: unknown,
    url?: unknown,
) => {
    try {
        const parsedPayload = parseJsonStringIfNeeded(payload);
        const { excludedFields, hashedFields } = buildMaskingFields(url);

        return JSON.stringify(
            maskFieldsDeep(parsedPayload, excludedFields, hashedFields),
        );
    } catch (error) {
        logDevelopmentOnly('[FARO AUDIT] Failed to sanitize/serialize payload', error);
        return '{}';
    }
};
