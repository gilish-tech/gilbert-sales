'use client';

import { useEffect, useState } from "react";
import { StatsCards } from "@/components/admin/stats-cards";
import { UsageChart } from "@/components/admin/usage-chart";
import { SystemHealthMonitor } from "@/components/admin/system-health";
import { RecentActivityTables } from "@/components/admin/recent-activity";
import { UserManagement } from "@/components/admin/user-management";
import { FailedProfiles } from "@/components/admin/failed-profiles";
import { CostTracker } from "@/components/admin/cost-tracker";
import {
    getDashboardStats,
    getUsageStats,
    getRecentActivity,
    getSystemHealth,
    getAllUsers,
    getFailedProfiles,
    getCostStats,
} from "@/lib/admin-api";
import {
    DashboardStats,
    UsageStats,
    RecentActivity,
    SystemHealth,
    UserWithActivity,
    FailedProfile,
    CostStats,
} from "@/types/admin";
import { motion } from "framer-motion";
import { RefreshCw, Shield, TrendingUp } from "lucide-react";
import { useRouter } from "next/navigation";

type TabType = "overview" | "users" | "failed" | "costs";

export default function AdminPage() {
    const router = useRouter();
    const [activeTab, setActiveTab] = useState<TabType>("overview");
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [isRefreshing, setIsRefreshing] = useState(false);

    // Data states
    const [dashboardStats, setDashboardStats] = useState<DashboardStats | null>(null);
    const [usageStats, setUsageStats] = useState<UsageStats | null>(null);
    const [recentActivity, setRecentActivity] = useState<RecentActivity | null>(null);
    const [systemHealth, setSystemHealth] = useState<SystemHealth | null>(null);
    const [users, setUsers] = useState<UserWithActivity[]>([]);
    const [usersTotal, setUsersTotal] = useState(0);
    const [failedProfiles, setFailedProfiles] = useState<FailedProfile[]>([]);
    const [failedTotal, setFailedTotal] = useState(0);
    const [costStats, setCostStats] = useState<CostStats | null>(null);

    // Pagination states
    const [usersPage, setUsersPage] = useState(0);
    const [failedPage, setFailedPage] = useState(0);

    const fetchData = async () => {
        try {
            setError(null);

            // Fetch overview data
            const [stats, usage, activity, health] = await Promise.all([
                getDashboardStats(),
                getUsageStats(),
                getRecentActivity(10),
                getSystemHealth(),
            ]);

            setDashboardStats(stats);
            setUsageStats(usage);
            setRecentActivity(activity);
            setSystemHealth(health);

            // Fetch users data
            const usersData = await getAllUsers(0, 50);
            setUsers(usersData.users);
            setUsersTotal(usersData.total);

            // Fetch failed profiles
            const failedData = await getFailedProfiles(0, 20);
            setFailedProfiles(failedData.failed_profiles);
            setFailedTotal(failedData.total);

            // Fetch cost stats
            const costs = await getCostStats(30);
            setCostStats(costs);

            setIsLoading(false);
        } catch (err) {
            console.error("Error fetching admin data:", err);
            setError(err instanceof Error ? err.message : "Failed to load admin data");
            setIsLoading(false);

            // If unauthorized, redirect to dashboard
            if (err instanceof Error && err.message.includes("Admin privileges")) {
                router.push("/dashboard");
            }
        }
    };

    const handleRefresh = async () => {
        setIsRefreshing(true);
        await fetchData();
        setIsRefreshing(false);
    };

    const handleUsersPageChange = async (page: number) => {
        setUsersPage(page);
        const usersData = await getAllUsers(page * 50, 50);
        setUsers(usersData.users);
    };

    const handleFailedPageChange = async (page: number) => {
        setFailedPage(page);
        const failedData = await getFailedProfiles(page * 20, 20);
        setFailedProfiles(failedData.failed_profiles);
    };

    useEffect(() => {
        fetchData();
    }, []);

    if (isLoading) {
        return (
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <div className="space-y-2">
                        <div className="h-10 w-64 bg-muted rounded-lg animate-pulse" />
                        <div className="h-4 w-48 bg-muted rounded animate-pulse" />
                    </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {[...Array(7)].map((_, i) => (
                        <div key={i} className="h-40 bg-muted rounded-2xl animate-pulse" />
                    ))}
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex items-center justify-center min-h-[60vh]">
                <div className="text-center space-y-4">
                    <div className="h-16 w-16 rounded-full bg-destructive/10 flex items-center justify-center mx-auto">
                        <Shield className="w-8 h-8 text-destructive" />
                    </div>
                    <h2 className="text-2xl font-bold text-foreground">Access Denied</h2>
                    <p className="text-muted-foreground max-w-md">{error}</p>
                    <button
                        onClick={() => router.push("/dashboard")}
                        className="px-4 py-2 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
                    >
                        Return to Dashboard
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-8 pb-8">
            {/* Header */}
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center justify-between"
            >
                <div className="space-y-1">
                    <div className="flex items-center gap-3">
                        <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-primary to-accent p-[2px]">
                            <div className="h-full w-full rounded-[10px] bg-background flex items-center justify-center">
                                <Shield className="w-6 h-6 text-primary" />
                            </div>
                        </div>
                        <div>
                            <h1 className="text-3xl font-bold tracking-tight text-gradient">
                                Admin Dashboard
                            </h1>
                            <p className="text-sm text-muted-foreground">
                                System overview and management
                            </p>
                        </div>
                    </div>
                </div>

                <button
                    onClick={handleRefresh}
                    disabled={isRefreshing}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
                    Refresh
                </button>
            </motion.div>

            {/* Tabs */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="flex items-center gap-2 border-b border-border"
            >
                <button
                    onClick={() => setActiveTab("overview")}
                    className={`px-4 py-2 font-medium text-sm transition-all relative ${activeTab === "overview"
                        ? "text-primary"
                        : "text-muted-foreground hover:text-foreground"
                        }`}
                >
                    Overview
                    {activeTab === "overview" && (
                        <motion.div
                            layoutId="activeTab"
                            className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary"
                        />
                    )}
                </button>
                <button
                    onClick={() => setActiveTab("users")}
                    className={`px-4 py-2 font-medium text-sm transition-all relative ${activeTab === "users"
                        ? "text-primary"
                        : "text-muted-foreground hover:text-foreground"
                        }`}
                >
                    Users ({usersTotal})
                    {activeTab === "users" && (
                        <motion.div
                            layoutId="activeTab"
                            className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary"
                        />
                    )}
                </button>
                <button
                    onClick={() => setActiveTab("failed")}
                    className={`px-4 py-2 font-medium text-sm transition-all relative ${activeTab === "failed"
                        ? "text-primary"
                        : "text-muted-foreground hover:text-foreground"
                        }`}
                >
                    Failed Profiles ({failedTotal})
                    {activeTab === "failed" && (
                        <motion.div
                            layoutId="activeTab"
                            className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary"
                        />
                    )}
                </button>
                <button
                    onClick={() => setActiveTab("costs")}
                    className={`px-4 py-2 font-medium text-sm transition-all relative ${activeTab === "costs"
                        ? "text-primary"
                        : "text-muted-foreground hover:text-foreground"
                        }`}
                >
                    LLM Costs
                    {activeTab === "costs" && (
                        <motion.div
                            layoutId="activeTab"
                            className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary"
                        />
                    )}
                </button>
            </motion.div>

            {/* Content */}
            {activeTab === "overview" && dashboardStats && usageStats && recentActivity && systemHealth && (
                <div className="space-y-6">
                    {/* Stats Cards */}
                    <StatsCards stats={dashboardStats} />

                    {/* Charts Row */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        <UsageChart stats={usageStats} />
                        <SystemHealthMonitor health={systemHealth} />
                    </div>

                    {/* Recent Activity */}
                    <RecentActivityTables activity={recentActivity} />
                </div>
            )}

            {activeTab === "users" && (
                <UserManagement
                    users={users}
                    total={usersTotal}
                    currentPage={usersPage}
                    onPageChange={handleUsersPageChange}
                />
            )}

            {activeTab === "failed" && (
                <FailedProfiles
                    profiles={failedProfiles}
                    total={failedTotal}
                    currentPage={failedPage}
                    onPageChange={handleFailedPageChange}
                />
            )}

            {activeTab === "costs" && costStats && (
                <CostTracker costs={costStats} />
            )}
        </div>
    );
}
