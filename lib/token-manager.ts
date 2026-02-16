// Token management utility for client-side token refresh
// This runs in the browser to check token expiry and trigger refresh

export interface DecodedToken {
    sub: string;
    exp: number;
    type: 'access' | 'refresh';
}

/**
 * Decode a JWT token without verification (client-side only)
 * Returns null if token is invalid
 */
export function decodeToken(token: string): DecodedToken | null {
    try {
        const base64Url = token.split('.')[1];
        if (!base64Url) return null;

        const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
        const jsonPayload = decodeURIComponent(
            atob(base64)
                .split('')
                .map(c => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
                .join('')
        );

        return JSON.parse(jsonPayload);
    } catch (error) {
        console.error('Failed to decode token:', error);
        return null;
    }
}

/**
 * Check if a token is expired
 */
export function isTokenExpired(token: string): boolean {
    const decoded = decodeToken(token);
    if (!decoded || !decoded.exp) return true;

    // Check if token expires in the next 5 minutes (300 seconds)
    const expiryTime = decoded.exp * 1000; // Convert to milliseconds
    const now = Date.now();
    const fiveMinutes = 5 * 60 * 1000;

    return expiryTime - now < fiveMinutes;
}

/**
 * Get time until token expiry in milliseconds
 */
export function getTimeUntilExpiry(token: string): number {
    const decoded = decodeToken(token);
    if (!decoded || !decoded.exp) return 0;

    const expiryTime = decoded.exp * 1000;
    const now = Date.now();

    return Math.max(0, expiryTime - now);
}

/**
 * Get token from cookie (client-side)
 */
export function getTokenFromCookie(cookieName: string): string | null {
    if (typeof document === 'undefined') return null;

    const cookies = document.cookie.split(';');
    for (const cookie of cookies) {
        const [name, value] = cookie.trim().split('=');
        if (name === cookieName) {
            return decodeURIComponent(value);
        }
    }
    return null;
}

/**
 * Format time remaining until expiry
 */
export function formatTimeRemaining(milliseconds: number): string {
    const seconds = Math.floor(milliseconds / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    if (days > 0) return `${days}d ${hours % 24}h`;
    if (hours > 0) return `${hours}h ${minutes % 60}m`;
    if (minutes > 0) return `${minutes}m ${seconds % 60}s`;
    return `${seconds}s`;
}
