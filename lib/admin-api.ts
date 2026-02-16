import {
    DashboardStats,
    UsageStats,
    RecentActivity,
    SystemHealth,
    UserWithActivity,
    FailedProfile,
    CostStats,
} from "@/types/admin";

async function fetchFromAdminAPI<T>(endpoint: string): Promise<T> {
    const url = `/api/admin?endpoint=${encodeURIComponent(endpoint)}`;

    const response = await fetch(url, {
        credentials: 'include',
    });

    if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));

        if (response.status === 401) {
            // Redirect to login
            if (typeof window !== 'undefined') {
                window.location.href = '/login?session=expired';
            }
            throw new Error('Session expired. Please login again.');
        }

        if (response.status === 403) {
            throw new Error("Admin privileges required");
        }

        throw new Error(errorData.error || errorData.detail || `API request failed: ${response.statusText}`);
    }

    return response.json();
}

export async function getDashboardStats(): Promise<DashboardStats> {
    return fetchFromAdminAPI<DashboardStats>("/admin/dashboard");
}

export async function getUsageStats(): Promise<UsageStats> {
    return fetchFromAdminAPI<UsageStats>("/admin/usage");
}

export async function getRecentActivity(limit: number = 10): Promise<RecentActivity> {
    return fetchFromAdminAPI<RecentActivity>(`/admin/activity?limit=${limit}`);
}

export async function getSystemHealth(): Promise<SystemHealth> {
    return fetchFromAdminAPI<SystemHealth>("/admin/health");
}

export async function getAllUsers(skip: number = 0, limit: number = 50): Promise<{
    users: UserWithActivity[];
    total: number;
}> {
    return fetchFromAdminAPI(`/admin/users?skip=${skip}&limit=${limit}`);
}

export async function getFailedProfiles(skip: number = 0, limit: number = 20): Promise<{
    failed_profiles: FailedProfile[];
    total: number;
}> {
    return fetchFromAdminAPI(`/admin/profiles/failed?skip=${skip}&limit=${limit}`);
}

export async function getCostStats(days: number = 30): Promise<CostStats> {
    return fetchFromAdminAPI<CostStats>(`/admin/costs?days=${days}`);
}
