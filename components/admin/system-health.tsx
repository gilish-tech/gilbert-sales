'use client';

import { SystemHealth } from "@/types/admin";
import { motion } from "framer-motion";
import { Database, Activity, Clock, AlertCircle } from "lucide-react";

interface SystemHealthProps {
    health: SystemHealth;
}

export function SystemHealthMonitor({ health }: SystemHealthProps) {
    const isHealthy = health.database_status === "healthy";
    const errorRateStatus = health.error_rate < 5 ? "healthy" : health.error_rate < 15 ? "warning" : "critical";

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.5 }}
            className="rounded-2xl bg-card border border-border p-6 hover:border-primary/50 hover:shadow-primary transition-all duration-300"
        >
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h3 className="text-lg font-bold text-foreground mb-1">System Health</h3>
                    <p className="text-sm text-muted-foreground">Real-time monitoring</p>
                </div>
                <div className={`h-3 w-3 rounded-full ${isHealthy ? 'bg-emerald-500 animate-pulse' : 'bg-destructive'}`} />
            </div>

            <div className="space-y-4">
                {/* Database Status */}
                <div className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
                    <div className="flex items-center gap-3">
                        <div className={`h-10 w-10 rounded-lg ${isHealthy ? 'bg-emerald-500/10' : 'bg-destructive/10'} flex items-center justify-center`}>
                            <Database className={`w-5 h-5 ${isHealthy ? 'text-emerald-500' : 'text-destructive'}`} />
                        </div>
                        <div>
                            <div className="text-sm font-medium text-foreground">Database</div>
                            <div className="text-xs text-muted-foreground">
                                {health.total_records.toLocaleString()} records
                            </div>
                        </div>
                    </div>
                    <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${isHealthy
                            ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/30'
                            : 'bg-destructive/10 text-destructive border border-destructive/30'
                        }`}>
                        {health.database_status}
                    </span>
                </div>

                {/* Error Rate */}
                <div className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
                    <div className="flex items-center gap-3">
                        <div className={`h-10 w-10 rounded-lg ${errorRateStatus === 'healthy' ? 'bg-emerald-500/10' :
                                errorRateStatus === 'warning' ? 'bg-amber-500/10' :
                                    'bg-destructive/10'
                            } flex items-center justify-center`}>
                            <AlertCircle className={`w-5 h-5 ${errorRateStatus === 'healthy' ? 'text-emerald-500' :
                                    errorRateStatus === 'warning' ? 'text-amber-500' :
                                        'text-destructive'
                                }`} />
                        </div>
                        <div>
                            <div className="text-sm font-medium text-foreground">Error Rate</div>
                            <div className="text-xs text-muted-foreground">
                                Profile failures
                            </div>
                        </div>
                    </div>
                    <div className="text-right">
                        <div className={`text-lg font-bold tabular-nums ${errorRateStatus === 'healthy' ? 'text-emerald-500' :
                                errorRateStatus === 'warning' ? 'text-amber-500' :
                                    'text-destructive'
                            }`}>
                            {health.error_rate.toFixed(1)}%
                        </div>
                    </div>
                </div>

                {/* Avg Completion Time */}
                <div className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
                    <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                            <Clock className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                            <div className="text-sm font-medium text-foreground">Avg. Completion</div>
                            <div className="text-xs text-muted-foreground">
                                Processing time
                            </div>
                        </div>
                    </div>
                    <div className="text-lg font-bold text-foreground tabular-nums">
                        {health.avg_completion_time}
                    </div>
                </div>

                {/* System Activity */}
                <div className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
                    <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-lg bg-accent/10 flex items-center justify-center">
                            <Activity className="w-5 h-5 text-accent" />
                        </div>
                        <div>
                            <div className="text-sm font-medium text-foreground">System Status</div>
                            <div className="text-xs text-muted-foreground">
                                All services operational
                            </div>
                        </div>
                    </div>
                    <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-500 border border-emerald-500/30">
                        Active
                    </span>
                </div>
            </div>
        </motion.div>
    );
}
