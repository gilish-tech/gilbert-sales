'use server'

import { fetchFromAPI } from "@/lib/api";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const ACCESS_TOKEN_COOKIE = 'auth_token';
const REFRESH_TOKEN_COOKIE = 'refresh_token';

// 30 minutes in seconds (matches backend ACCESS_TOKEN_EXPIRE_MINUTES)
const ACCESS_TOKEN_MAX_AGE = 30 * 60;
// 7 days in seconds (matches backend REFRESH_TOKEN_EXPIRE_DAYS)
const REFRESH_TOKEN_MAX_AGE = 7 * 24 * 60 * 60;

async function setAuthCookies(accessToken: string, refreshToken: string) {
    const cookieStore = await cookies();

    // Store access token with 30 minute expiry
    cookieStore.set(ACCESS_TOKEN_COOKIE, accessToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        maxAge: ACCESS_TOKEN_MAX_AGE,
        path: '/',
        sameSite: 'lax',
    });

    // Store refresh token with 7 day expiry
    cookieStore.set(REFRESH_TOKEN_COOKIE, refreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        maxAge: REFRESH_TOKEN_MAX_AGE,
        path: '/',
        sameSite: 'lax',
    });
}

export async function login(formData: FormData) {
    const email = formData.get('email');
    const password = formData.get('password');

    if (!email || !password) {
        return { error: 'Email and password are required' };
    }

    try {
        const data = await fetchFromAPI('/auth/login', {
            method: 'POST',
            body: JSON.stringify({ email, password }),
        });

        await setAuthCookies(data.access_token, data.refresh_token);
    } catch (error: any) {
        return { error: error.message || 'Login failed' };
    }

    redirect('/');
}

export async function register(formData: FormData) {
    const email = formData.get('email');
    const password = formData.get('password');
    const username = formData.get('username') || email?.toString().split('@')[0];

    if (!email || !password) {
        return { error: 'Email and password are required' };
    }

    try {
        const data = await fetchFromAPI('/auth/register', {
            method: 'POST',
            body: JSON.stringify({ email, password, username }),
        });

        await setAuthCookies(data.access_token, data.refresh_token);
    } catch (error: any) {
        return { error: error.message || 'Registration failed' };
    }

    redirect('/');
}

export async function exchangeGoogleCode(code: string) {
    if (!code) {
        return { error: 'No code provided' };
    }

    try {
        const data = await fetchFromAPI('/auth/google/callback', {
            method: 'POST',
            body: JSON.stringify({ code }),
        });

        await setAuthCookies(data.access_token, data.refresh_token);
    } catch (error: any) {
        return { error: error.message || 'Google Auth failed' };
    }

    redirect('/');
}

export async function refreshAccessToken(): Promise<{ success: boolean; error?: string }> {
    try {
        const cookieStore = await cookies();
        const refreshToken = cookieStore.get(REFRESH_TOKEN_COOKIE)?.value;

        if (!refreshToken) {
            return { success: false, error: 'No refresh token found' };
        }

        const data = await fetchFromAPI('/auth/refresh', {
            method: 'POST',
            body: JSON.stringify({ refresh_token: refreshToken }),
        });

        await setAuthCookies(data.access_token, data.refresh_token);
        return { success: true };
    } catch (error: any) {
        return { success: false, error: error.message || 'Token refresh failed' };
    }
}

export async function logout() {
    const cookieStore = await cookies();
    cookieStore.delete(ACCESS_TOKEN_COOKIE);
    cookieStore.delete(REFRESH_TOKEN_COOKIE);
    redirect('/login');
}

export async function getSession() {
    const cookieStore = await cookies();
    const accessToken = cookieStore.get(ACCESS_TOKEN_COOKIE)?.value;
    const refreshToken = cookieStore.get(REFRESH_TOKEN_COOKIE)?.value;

    return {
        accessToken,
        refreshToken,
        isAuthenticated: !!accessToken,
    };
}

export async function getUser() {
    try {
        const cookieStore = await cookies();
        const accessToken = cookieStore.get(ACCESS_TOKEN_COOKIE)?.value;
        // const cookieHeader = cookieStore.toString(); // Not needed if we send Auth header directly

        console.log('[getUser] Attempting to fetch user. AccessToken present:', !!accessToken);

        if (!accessToken) {
            console.log('[getUser] No access token found in cookies');
            return null;
        }

        // 1. Try fetching user with current access token
        const response = await fetchFromAPI('/auth/me', {
            headers: {
                'Authorization': `Bearer ${accessToken}`
            }
        });
        console.log('[getUser] Fetch success:', response ? 'User found' : 'No response');
        return response; // Success

    } catch (error: any) {
        console.error('[getUser] Initial fetch failed:', error.message);

        // 2. If 401, try refreshing token
        if (error.message && (error.message.includes('401') || error.message.includes('Unauthorized') || error.message.includes('Session expired'))) {
            console.log('[getUser] Access token expired, refreshing...');

            const refreshResult = await refreshAccessToken();

            if (refreshResult.success) {
                console.log('[getUser] Refresh success, retrying fetch...');
                // 3. If refresh success, get NEW access token
                const newCookieStore = await cookies();
                const newAccessToken = newCookieStore.get(ACCESS_TOKEN_COOKIE)?.value;

                if (!newAccessToken) {
                    console.error('[getUser] New access token missing after refresh');
                    return null;
                }

                try {
                    const retryResponse = await fetchFromAPI('/auth/me', {
                        headers: {
                            'Authorization': `Bearer ${newAccessToken}`
                        }
                    });
                    console.log('[getUser] Retry success');
                    return retryResponse;
                } catch (retryError) {
                    console.error('[getUser] Retry failed:', retryError);
                    return null;
                }
            } else {
                console.error('[getUser] Refresh failed:', refreshResult.error);
            }
        }
        return null;
    }
}
