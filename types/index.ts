export enum ProfileStatus {
    PENDING = "pending",
    PROCESSING = "processing",
    COMPLETED = "completed",
    FAILED = "failed",
}

export interface User {
    id: string;
    email: string;
    username: string;
    is_admin: boolean;
    profile_count?: number;
    auth_provider?: string;
}

export interface NormalizedProfile {
    full_name: string;
    current_title: string;
    current_company: string;
    location: string;
    total_experience_years: number;
    education_level?: string;
    total_connections?: number;
    skills?: string[];
    headline?: string;
    linkedin_url?: string;
    profile_photo?: string;
}

export interface Profile {
    profile_id: string;
    id?: string; // backward comp if needed
    status: ProfileStatus;
    created_at?: string;
    error_message?: string;
    normalized_profile?: NormalizedProfile;
    normalized_data?: {
        company_only?: boolean;
        company_name?: string;
        [key: string]: any;
    };
    raw_data?: any;
}

export interface DashboardStats {
    total_users: number;
    total_profiles: number;
    profiles_completed: number;
    profiles_failed: number;
    profiles_today: number;
    profiles_this_week: number;
}

export interface Company {
    id: string;
    name: string;
    website: string;
    enriched_data?: any;
}
