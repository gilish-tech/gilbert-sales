'use client';

import { UsageStats } from "@/types/admin";
import { motion } from "framer-motion";
import { TrendingUp } from "lucide-react";

interface UsageChartProps {
    stats: UsageStats;
}

export function UsageChart({ stats }: UsageChartProps) {
    const maxCount = Math.max(...stats.ingestions_by_day.map(d => d.count), 1);

    // Fill in missing days with 0 if needed
    const chartData = stats.ingestions_by_day.length > 0
        ? stats.ingestions_by_day
        : [{ date: new Date().toISOString().split('T')[0], count: 0 }];

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.5 }}
            className="rounded-2xl bg-card border border-border p-6 hover:border-primary/50 hover:shadow-primary transition-all duration-300"
        >
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h3 className="text-lg font-bold text-foreground mb-1">Usage Analytics</h3>
                    <p className="text-sm text-muted-foreground">Last 7 days activity</p>
                </div>
                <div className="text-right">
                    <div className="text-2xl font-bold text-foreground tabular-nums">
                        {stats.total_ingestions.toLocaleString()}
                    </div>
                    <div className="text-xs text-muted-foreground">Total Ingestions</div>
                </div>
            </div>

            {/* Chart */}
            <div className="relative h-48 mb-4">
                <div className="absolute inset-0 flex items-end justify-between gap-2">
                    {chartData.map((data, index) => {
                        const height = maxCount > 0 ? (data.count / maxCount) * 100 : 0;
                        const date = new Date(data.date);
                        const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });

                        return (
                            <div key={data.date} className="flex-1 flex flex-col items-center gap-2 group">
                                <motion.div
                                    initial={{ height: 0 }}
                                    animate={{ height: `${height}%` }}
                                    transition={{ delay: 0.8 + index * 0.1, duration: 0.5 }}
                                    className="w-full rounded-t-lg bg-gradient-to-t from-primary to-accent relative cursor-pointer hover:opacity-80 transition-opacity"
                                    style={{ minHeight: height > 0 ? '4px' : '0' }}
                                >
                                    {/* Tooltip */}
                                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                                        <div className="bg-foreground text-background text-xs font-medium px-2 py-1 rounded whitespace-nowrap">
                                            {data.count} ingestions
                                        </div>
                                        <div className="w-2 h-2 bg-foreground rotate-45 -mt-1 mx-auto" />
                                    </div>
                                </motion.div>
                                <span className="text-xs text-muted-foreground font-medium">
                                    {dayName}
                                </span>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-border">
                <div>
                    <div className="text-xs text-muted-foreground mb-1">Ingestions</div>
                    <div className="text-lg font-bold text-foreground tabular-nums">
                        {stats.total_ingestions.toLocaleString()}
                    </div>
                </div>
                <div>
                    <div className="text-xs text-muted-foreground mb-1">AI Generations</div>
                    <div className="text-lg font-bold text-foreground tabular-nums">
                        {stats.total_ai_generations.toLocaleString()}
                    </div>
                </div>
                <div>
                    <div className="text-xs text-muted-foreground mb-1">Exports</div>
                    <div className="text-lg font-bold text-foreground tabular-nums">
                        {stats.total_exports.toLocaleString()}
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
