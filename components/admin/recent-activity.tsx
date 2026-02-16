'use client';

import { RecentActivity } from "@/types/admin";
import { motion } from "framer-motion";
import { User, FileText, ExternalLink } from "lucide-react";
import Link from "next/link";

interface RecentActivityProps {
    activity: RecentActivity;
}

function StatusBadge({ status }: { status: string }) {
    const styles = {
        'completed': "bg-emerald-500/10 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border-emerald-500/30",
        'processing': "bg-primary/10 dark:bg-primary/20 text-primary dark:text-primary animate-pulse border-primary/30",
        'pending': "bg-muted text-muted-foreground border-border",
        'failed': "bg-destructive/10 dark:bg-destructive/20 text-destructive dark:text-destructive border-destructive/30",
    };

    return (
        <span className={`px-2 py-0.5 rounded-full text-[10px] uppercase tracking-wider font-semibold border ${styles[status as keyof typeof styles] || styles.pending}`}>
            {status}
        </span>
    );
}

export function RecentActivityTables({ activity }: RecentActivityProps) {
    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Recent Profiles */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9, duration: 0.5 }}
                className="rounded-2xl bg-card border border-border p-6 hover:border-primary/50 hover:shadow-primary transition-all duration-300"
            >
                <div className="flex items-center gap-3 mb-4">
                    <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-primary to-accent p-[2px]">
                        <div className="h-full w-full rounded-[9px] bg-card flex items-center justify-center">
                            <FileText className="w-5 h-5 text-primary" />
                        </div>
                    </div>
                    <div>
                        <h3 className="text-lg font-bold text-foreground">Recent Profiles</h3>
                        <p className="text-xs text-muted-foreground">Latest submissions</p>
                    </div>
                </div>

                <div className="space-y-2">
                    {activity.recent_profiles.length === 0 ? (
                        <div className="text-center py-8 text-muted-foreground text-sm">
                            No profiles yet
                        </div>
                    ) : (
                        activity.recent_profiles.map((profile, index) => (
                            <motion.div
                                key={profile.id}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 1 + index * 0.05 }}
                            >
                                <Link href={`/profiles/${profile.id}`}>
                                    <div className="group p-3 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer border border-transparent hover:border-border">
                                        <div className="flex items-center justify-between mb-2">
                                            <span className="font-medium text-sm text-foreground group-hover:text-primary transition-colors line-clamp-1">
                                                {profile.full_name || "Company Profile"}
                                            </span>
                                            <StatusBadge status={profile.status} />
                                        </div>
                                        <div className="flex items-center justify-between text-xs text-muted-foreground">
                                            <span className="line-clamp-1">
                                                {profile.linkedin_url ? new URL(profile.linkedin_url).hostname : 'N/A'}
                                            </span>
                                            <span>
                                                {new Date(profile.created_at).toLocaleDateString()}
                                            </span>
                                        </div>
                                    </div>
                                </Link>
                            </motion.div>
                        ))
                    )}
                </div>
            </motion.div>

            {/* Recent Users */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1, duration: 0.5 }}
                className="rounded-2xl bg-card border border-border p-6 hover:border-primary/50 hover:shadow-primary transition-all duration-300"
            >
                <div className="flex items-center gap-3 mb-4">
                    <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600 p-[2px]">
                        <div className="h-full w-full rounded-[9px] bg-card flex items-center justify-center">
                            <User className="w-5 h-5 text-emerald-500" />
                        </div>
                    </div>
                    <div>
                        <h3 className="text-lg font-bold text-foreground">Recent Users</h3>
                        <p className="text-xs text-muted-foreground">New registrations</p>
                    </div>
                </div>

                <div className="space-y-2">
                    {activity.recent_users.length === 0 ? (
                        <div className="text-center py-8 text-muted-foreground text-sm">
                            No users yet
                        </div>
                    ) : (
                        activity.recent_users.map((user, index) => (
                            <motion.div
                                key={user.id}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 1.1 + index * 0.05 }}
                                className="p-3 rounded-lg hover:bg-muted/50 transition-colors border border-transparent hover:border-border"
                            >
                                <div className="flex items-center justify-between mb-2">
                                    <div className="flex items-center gap-2">
                                        <div className="h-8 w-8 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white text-xs font-bold">
                                            {user.username.charAt(0).toUpperCase()}
                                        </div>
                                        <div>
                                            <div className="font-medium text-sm text-foreground line-clamp-1">
                                                {user.username}
                                            </div>
                                            <div className="text-xs text-muted-foreground line-clamp-1">
                                                {user.email}
                                            </div>
                                        </div>
                                    </div>
                                    <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-primary/10 text-primary border border-primary/30">
                                        {user.auth_provider}
                                    </span>
                                </div>
                                <div className="text-xs text-muted-foreground">
                                    Joined {new Date(user.created_at).toLocaleDateString()}
                                </div>
                            </motion.div>
                        ))
                    )}
                </div>
            </motion.div>
        </div>
    );
}
