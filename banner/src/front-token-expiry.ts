/**
 * Checks if a Base64-encoded JSON token is expired
 * Assumes the `up.exp` field is a UNIX timestamp (seconds)
 * @param base64Token The Base64-encoded token string
 * @returns true if token is expired or invalid, false if valid
 */
export function isFrontTOkenExpired(base64Token: string): boolean {
    if (!base64Token) return true;

    try {
        // Decode Base64 → JSON
        const decodedJson = Buffer.from(base64Token, 'base64').toString('utf-8');
        const payload = JSON.parse(decodedJson);

        // Get UNIX timestamp from `up.exp` (seconds)
        const expUnix = payload?.up?.exp;
        if (!expUnix) return true; // treat missing expiry as expired

        // Current time in seconds
        const nowUnix = Math.floor(Date.now() / 1000);

        // Token expired more than 12 hours ago? (12 * 3600 seconds)
        const twelveHoursInSeconds = 12 * 3600;
        return nowUnix - expUnix > twelveHoursInSeconds;
    } catch (err) {
        // Malformed token → expired
        return true;
    }
}
