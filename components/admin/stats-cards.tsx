'use client';

import { DashboardStats } from "@/types/admin";
import { motion } from "framer-motion";
import { Users, FileText, Building2, Brain, TrendingUp, Clock, Calendar } from "lucide-react";
import { useEffect, useState } from "react";

interface StatCardProps {
    title: string;
    value: number;
    icon: React.ReactNode;
    trend?: string;
    gradient: string;
    delay?: number;
}

function StatCard({ title, value, icon, trend, gradient, delay = 0 }: StatCardProps) {
    const [count, setCount] = useState(0);

    useEffect(() => {
        const duration = 1000;
        const steps = 60;
        const increment = value / steps;
        let current = 0;

        const timer = setInterval(() => {
            current += increment;
            if (current >= value) {
                setCount(value);
                clearInterval(timer);
            } else {
                setCount(Math.floor(current));
            }
        }, duration / steps);

        return () => clearInterval(timer);
    }, [value]);

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay, duration: 0.5 }}
            className="group relative rounded-2xl bg-card border border-border p-6 hover:border-primary/50 hover:shadow-primary transition-all duration-300 hover-lift"
        >
            <div className="flex items-start justify-between mb-4">
                <div className={`h-12 w-12 rounded-xl ${gradient} p-[2px]`}>
                    <div className="h-full w-full rounded-[10px] bg-card flex items-center justify-center">
                        {icon}
                    </div>
                </div>
                {trend && (
                    <span className="text-xs text-emerald-500 font-medium flex items-center gap-1">
                        <TrendingUp className="w-3 h-3" />
                        {trend}
                    </span>
                )}
            </div>

            <h3 className="text-3xl font-bold text-foreground mb-1 tabular-nums">
                {count.toLocaleString()}
            </h3>
            <p className="text-sm text-muted-foreground">{title}</p>

            <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-transparent group-hover:ring-primary/20 transition-all duration-300 pointer-events-none" />
        </motion.div>
    );
}

interface ProfileStatusCardProps {
    stats: DashboardStats;
    delay?: number;
}

function ProfileStatusCard({ stats, delay = 0 }: ProfileStatusCardProps) {
    const total = stats.total_profiles;
    const completed = stats.profiles_completed;
    const processing = stats.profiles_processing;
    const pending = stats.profiles_pending;
    const failed = stats.profiles_failed;

    const completedPercent = total > 0 ? (completed / total) * 100 : 0;
    const processingPercent = total > 0 ? (processing / total) * 100 : 0;
    const pendingPercent = total > 0 ? (pending / total) * 100 : 0;
    const failedPercent = total > 0 ? (failed / total) * 100 : 0;

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay, duration: 0.5 }}
            className="group relative rounded-2xl bg-card border border-border p-6 hover:border-primary/50 hover:shadow-primary transition-all duration-300 hover-lift"
        >
            <div className="flex items-start justify-between mb-4">
                <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-primary to-accent p-[2px]">
                    <div className="h-full w-full rounded-[10px] bg-card flex items-center justify-center">
                        <FileText className="w-6 h-6 text-primary" />
                    </div>
                </div>
            </div>

            <h3 className="text-3xl font-bold text-foreground mb-1 tabular-nums">
                {total.toLocaleString()}
            </h3>
            <p className="text-sm text-muted-foreground mb-4">Total Profiles</p>

            <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                    <span className="text-emerald-500 font-medium flex items-center gap-1">
                        <div className="w-2 h-2 rounded-full bg-emerald-500" />
                        Completed
                    </span>
                    <span className="text-muted-foreground tabular-nums">
                        {completed} ({completedPercent.toFixed(0)}%)
                    </span>
                </div>
                <div className="flex items-center justify-between text-xs">
                    <span className="text-primary font-medium flex items-center gap-1">
                        <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                        Processing
                    </span>
                    <span className="text-muted-foreground tabular-nums">
                        {processing} ({processingPercent.toFixed(0)}%)
                    </span>
                </div>
                <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground font-medium flex items-center gap-1">
                        <div className="w-2 h-2 rounded-full bg-muted-foreground" />
                        Pending
                    </span>
                    <span className="text-muted-foreground tabular-nums">
                        {pending} ({pendingPercent.toFixed(0)}%)
                    </span>
                </div>
                {failed > 0 && (
                    <div className="flex items-center justify-between text-xs">
                        <span className="text-destructive font-medium flex items-center gap-1">
                            <div className="w-2 h-2 rounded-full bg-destructive" />
                            Failed
                        </span>
                        <span className="text-muted-foreground tabular-nums">
                            {failed} ({failedPercent.toFixed(0)}%)
                        </span>
                    </div>
                )}
            </div>

            <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-transparent group-hover:ring-primary/20 transition-all duration-300 pointer-events-none" />
        </motion.div>
    );
}

interface StatsCardsProps {
    stats: DashboardStats;
}

export function StatsCards({ stats }: StatsCardsProps) {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard
                title="Total Users"
                value={stats.total_users}
                icon={<Users className="w-6 h-6 text-primary" />}
                gradient="bg-gradient-to-br from-primary to-accent"
                delay={0}
            />

            <ProfileStatusCard stats={stats} delay={0.1} />

            <StatCard
                title="Companies Analyzed"
                value={stats.total_companies}
                icon={<Building2 className="w-6 h-6 text-emerald-500" />}
                gradient="bg-gradient-to-br from-emerald-500 to-teal-600"
                delay={0.2}
            />

            <StatCard
                title="AI Briefs Generated"
                value={stats.total_personality_briefs}
                icon={<Brain className="w-6 h-6 text-accent" />}
                gradient="bg-gradient-to-br from-accent to-purple-600"
                delay={0.3}
            />

            <StatCard
                title="Profiles Today"
                value={stats.profiles_today}
                icon={<Clock className="w-6 h-6 text-primary" />}
                gradient="bg-gradient-to-br from-primary to-blue-600"
                delay={0.4}
            />

            <StatCard
                title="This Week"
                value={stats.profiles_this_week}
                icon={<Calendar className="w-6 h-6 text-accent" />}
                gradient="bg-gradient-to-br from-accent to-purple-600"
                delay={0.5}
            />

            <StatCard
                title="This Month"
                value={stats.profiles_this_month}
                icon={<TrendingUp className="w-6 h-6 text-emerald-500" />}
                gradient="bg-gradient-to-br from-emerald-500 to-teal-600"
                trend="+12%"
                delay={0.6}
            />
        </div>
    );
}
