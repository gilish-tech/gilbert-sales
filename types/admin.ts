// Admin Dashboard Types

export interface DashboardStats {
    total_users: number;
    total_profiles: number;
    profiles_completed: number;
    profiles_pending: number;
    profiles_processing: number;
    profiles_failed: number;
    total_companies: number;
    total_personality_briefs: number;
    profiles_today: number;
    profiles_this_week: number;
    profiles_this_month: number;
}

export interface UsageStats {
    total_ingestions: number;
    total_ai_generations: number;
    total_exports: number;
    ingestions_by_day: Array<{
        date: string;
        count: number;
    }>;
}

export interface RecentProfile {
    id: string;
    full_name: string | null;
    status: string;
    created_at: string;
    linkedin_url: string | null;
}

export interface RecentUser {
    id: string;
    email: string;
    username: string;
    auth_provider: string;
    created_at: string;
}

export interface RecentActivity {
    recent_profiles: RecentProfile[];
    recent_users: RecentUser[];
}

export interface SystemHealth {
    database_status: string;
    total_records: number;
    avg_completion_time: string;
    error_rate: number;
}

export interface UserWithActivity {
    id: string;
    email: string;
    username: string;
    auth_provider: string;
    is_active: boolean;
    created_at: string;
    profile_count: number;
}

export interface FailedProfile {
    id: string;
    user_id: string;
    full_name: string | null;
    linkedin_url: string | null;
    error_message: string | null;
    created_at: string;
}

export interface CostStats {
    total_cost_usd: number;
    total_tokens: number;
    costs_by_day: Array<{
        date: string;
        cost_usd: number;
        tokens: number;
    }>;
    costs_by_model: Array<{
        model: string;
        cost_usd: number;
        tokens: number;
        requests: number;
    }>;
    average_cost_per_request: number;
}
