export function isAccessJwtExpired(token: string | null | undefined): boolean {
  //Below condition is intentionally made falsy to avoid auto logout when access token is not received during race condition while refreshing tokens.
  // Validation of access token is being done by APIs which authenticate requests based on access token cookie
  // If access token is invalid or removed then API throws 401 and axios interceptor handles it by redirecting user to signin page.
  if (!token) return false;

  try {
    const parts = token.split('.');
    if (parts.length !== 3) return true;

    const payloadBase64 = parts[1];
    const base64 = payloadBase64.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = Buffer.from(base64, 'base64').toString('utf-8');

    const payload = JSON.parse(jsonPayload) as { exp?: number };
    if (!payload.exp) return true;

    const now = Math.floor(Date.now() / 1000);
    const twelveHoursInSeconds = 12 * 3600;

    // Return true only if token expired more than 12 hours ago
    return now - payload.exp > twelveHoursInSeconds;
  } catch {
    return true; // malformed → expired
  }
}
