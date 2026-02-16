const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api';
const SITE_URL = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';

let isRefreshing = false;
let refreshPromise: Promise<boolean> | null = null;

async function refreshToken(): Promise<boolean> {
    // If already refreshing, wait for that promise
    if (isRefreshing && refreshPromise) {
        return refreshPromise;
    }

    isRefreshing = true;
    refreshPromise = (async () => {
        try {
            const baseUrl = typeof window === 'undefined' ? SITE_URL : '';
            const response = await fetch(`${baseUrl}/api/auth/refresh`, {
                method: 'POST',
                credentials: 'include',
            });

            if (!response.ok) {
                throw new Error('Token refresh failed');
            }

            return true;
        } catch (error) {
            console.error('[API] Token refresh failed:', error);

            // Logout user
            const baseUrl = typeof window === 'undefined' ? SITE_URL : '';
            await fetch(`${baseUrl}/api/auth/logout`, {
                method: 'POST',
                credentials: 'include',
            });

            // Redirect to login
            if (typeof window !== 'undefined') {
                window.location.href = '/login?session=expired';
            }

            return false;
        } finally {
            isRefreshing = false;
            refreshPromise = null;
        }
    })();

    return refreshPromise;
}

export async function fetchFromAPI(endpoint: string, options: RequestInit = {}) {
    const url = `${API_URL}${endpoint}`;
    const headers = {
        'Content-Type': 'application/json',
        ...options.headers,
    };

    let response = await fetch(url, {
        ...options,
        headers,
    });

    // Handle 401 - Token expired
    // Only attempt refresh on client-side. Server-side should handle 401s explicitly to avoid loops and cookie issues.
    if (response.status === 401 && typeof window !== 'undefined') {
        console.log('[API] Received 401, attempting token refresh...');

        const refreshed = await refreshToken();

        if (refreshed) {
            // Retry the original request with new token
            console.log('[API] Token refreshed, retrying request...');
            response = await fetch(url, {
                ...options,
                headers,
            });
        } else {
            // Refresh failed, user will be redirected to login
            throw new Error('Session expired. Please login again.');
        }
    }

    if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.detail || `API request failed: ${response.statusText}`);
    }

    if (response.status === 204) {
        return null;
    }

    return response.json();
}

