'use client';

import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { isTokenExpired, getTimeUntilExpiry, formatTimeRemaining } from '@/lib/token-manager';

interface TokenRefreshContextType {
    isRefreshing: boolean;
    timeUntilExpiry: number | null;
}

const TokenRefreshContext = createContext<TokenRefreshContextType>({
    isRefreshing: false,
    timeUntilExpiry: null,
});

export function useTokenRefresh() {
    return useContext(TokenRefreshContext);
}

interface TokenRefreshProviderProps {
    children: React.ReactNode;
}

export function TokenRefreshProvider({ children }: TokenRefreshProviderProps) {
    const router = useRouter();
    const [isRefreshing, setIsRefreshing] = useState(false);
    const [timeUntilExpiry, setTimeUntilExpiry] = useState<number | null>(null);

    const refreshToken = useCallback(async () => {
        if (isRefreshing) return;

        try {
            setIsRefreshing(true);
            console.log('[TokenRefresh] Refreshing access token...');

            const response = await fetch('/api/auth/refresh', {
                method: 'POST',
                credentials: 'include', // Important: send cookies
            });

            if (!response.ok) {
                throw new Error('Token refresh failed');
            }

            console.log('[TokenRefresh] Token refreshed successfully');

            // Force router refresh to update server components with new token
            router.refresh();
        } catch (error) {
            console.error('[TokenRefresh] Failed to refresh token:', error);

            // Token refresh failed - logout user
            console.log('[TokenRefresh] Logging out due to refresh failure');
            await fetch('/api/auth/logout', {
                method: 'POST',
                credentials: 'include',
            });

            router.push('/login?session=expired');
        } finally {
            setIsRefreshing(false);
        }
    }, [isRefreshing, router]);

    const checkTokenExpiry = useCallback(async () => {
        try {
            // Get token from cookie by making a request to our API
            const response = await fetch('/api/auth/check-token', {
                credentials: 'include',
            });

            if (!response.ok) {
                // No valid token, user should be logged out
                return;
            }

            const { token, expiresIn } = await response.json();

            if (!token) return;

            setTimeUntilExpiry(expiresIn);

            // If token expires in less than 5 minutes, refresh it
            if (isTokenExpired(token)) {
                console.log('[TokenRefresh] Token expiring soon, triggering refresh');
                await refreshToken();
            }
        } catch (error) {
            console.error('[TokenRefresh] Error checking token expiry:', error);
        }
    }, [refreshToken]);

    useEffect(() => {
        // Check token expiry immediately on mount
        checkTokenExpiry();

        // Set up interval to check every minute
        const interval = setInterval(() => {
            checkTokenExpiry();
        }, 60 * 1000); // Check every 60 seconds

        return () => clearInterval(interval);
    }, [checkTokenExpiry]);

    // Log time until expiry for debugging
    useEffect(() => {
        if (timeUntilExpiry !== null && timeUntilExpiry > 0) {
            console.log(`[TokenRefresh] Time until expiry: ${formatTimeRemaining(timeUntilExpiry)}`);
        }
    }, [timeUntilExpiry]);

    return (
        <TokenRefreshContext.Provider value={{ isRefreshing, timeUntilExpiry }}>
            {children}
        </TokenRefreshContext.Provider>
    );
}
