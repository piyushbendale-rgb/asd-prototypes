import { sha256 } from 'js-sha256';

// Length of the hex digest kept in logs. 16 hex characters (64 bits) keeps
// accidental collisions negligible while keeping log lines readable.
const PII_HASH_LENGTH = 16;

const PII_HASH_PREFIX = 'REDACTED_sha256:';

/**
 * Turns a personally identifiable value into a stable pseudonym for logging.
 *
 * WHY HASH INSTEAD OF REDACTING
 * Redaction is the default everywhere in the Faro masking policy, and it is the stronger
 * control: `[REDACTED]` cannot be reversed by anyone. But it also destroys the link between
 * log lines. On the pre-authentication endpoints (see FARO_EMAIL_HASHED_ENDPOINTS) there is
 * no `userId` yet, so the email is the only thing tying a sequence of events to one person.
 * Redacting it there would make a burst of failed sign-ins or a password-reset loop
 * indistinguishable from unrelated traffic. Hashing keeps that one property -- equal inputs
 * produce equal outputs -- while keeping the address itself out of the log. On every
 * authenticated request `userId` already provides the link, so the email is redacted rather
 * than hashed and this function is not involved.
 *
 * WHY THIS RUNS IN THE BROWSER
 * Not by preference. Faro is a browser SDK: it collects in the page and ships straight to
 * the collector, so there is no server of ours in the path that could mask the data first.
 * Masking therefore has to happen before the value is handed to Faro, which means here.
 * The consequence is that the algorithm is public: it ships in the JS bundle, so an attacker
 * knows exactly how to reproduce a digest. That is also why the digest is unsalted -- a salt
 * would ship in the same bundle and protect nothing, while costing us stability of the
 * pseudonym across sessions and deploys, which is the entire point of hashing here.
 *
 * WHAT THIS PREVENTS
 * Casual and incidental exposure, which is the realistic risk for an observability backend:
 * addresses no longer appear on Grafana dashboards, in screenshots pasted into tickets, in
 * CSV exports, or in front of the wide set of people who can read production logs. Nobody
 * can read an address straight off a log line, and the logs cannot be bulk-harvested into a
 * usable contact list.
 *
 * WHAT THIS DOES NOT PREVENT
 * A targeted lookup. Email addresses are low entropy and highly guessable
 * (`first.last@company.com`), SHA-256 is fast, and our user base is an enumerable set. Anyone
 * holding a log line who can guess or list candidate addresses can hash them and confirm
 * which one a digest belongs to -- in milliseconds, for a realistic candidate list. The
 * truncation to 64 bits neither helps nor hurts this. So this is pseudonymisation, not
 * anonymisation: under GDPR the logs remain personal data and keep the same access-control
 * and retention obligations as if they held the addresses in plaintext. Treat the output as
 * a correlation key, never as a privacy guarantee.
 *
 * ONLY FOR CASE-INSENSITIVE IDENTIFIERS
 * The input is trimmed and lowercased so one identity maps to one pseudonym. That is correct
 * for an email address and wrong for anything case-sensitive: do NOT use this for opaque
 * credential logins, where `FeedUser` and `feeduser` would collapse into a single audit
 * identity and attribute activity to the wrong credential. Redact those instead.
 */
export const hashPiiValue = (value: string): string => {
    // Already a pseudonym: Faro runs beforeSend twice on one item when a non-batched transport is added.
    if (value.startsWith(PII_HASH_PREFIX)) return value;

    const normalized = value.trim().toLowerCase();

    if (normalized.length === 0) return value;

    return `${PII_HASH_PREFIX}${sha256(normalized).slice(0, PII_HASH_LENGTH)}`;
};
