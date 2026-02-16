'use client';

import { CostStats } from "@/types/admin";
import { Card } from "@/components/ui/card";
import { DollarSign, Zap, TrendingUp, Activity } from "lucide-react";
import { motion } from "framer-motion";
import {
    LineChart,
    Line,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    Legend
} from "recharts";

interface CostTrackerProps {
    costs: CostStats;
}

export function CostTracker({ costs }: CostTrackerProps) {
    // Format currency
    const formatCurrency = (value: number) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 6,
            maximumFractionDigits: 6
        }).format(value);
    };

    // Format large numbers
    const formatNumber = (value: number) => {
        return new Intl.NumberFormat('en-US').format(value);
    };

    return (
        <div className="space-y-6">
            {/* Cost Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                >
                    <Card className="p-6 bg-gradient-to-br from-green-500/10 to-emerald-500/10 border-green-500/20">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-muted-foreground font-medium">Total Cost</p>
                                <h3 className="text-2xl font-bold text-green-600 dark:text-green-400 mt-2">
                                    {formatCurrency(costs.total_cost_usd)}
                                </h3>
                            </div>
                            <div className="h-12 w-12 rounded-xl bg-green-500/20 flex items-center justify-center">
                                <DollarSign className="w-6 h-6 text-green-600 dark:text-green-400" />
                            </div>
                        </div>
                    </Card>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                >
                    <Card className="p-6 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 border-blue-500/20">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-muted-foreground font-medium">Total Tokens</p>
                                <h3 className="text-2xl font-bold text-blue-600 dark:text-blue-400 mt-2">
                                    {formatNumber(costs.total_tokens)}
                                </h3>
                            </div>
                            <div className="h-12 w-12 rounded-xl bg-blue-500/20 flex items-center justify-center">
                                <Zap className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                            </div>
                        </div>
                    </Card>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                >
                    <Card className="p-6 bg-gradient-to-br from-purple-500/10 to-pink-500/10 border-purple-500/20">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-muted-foreground font-medium">Avg Cost/Request</p>
                                <h3 className="text-2xl font-bold text-purple-600 dark:text-purple-400 mt-2">
                                    {formatCurrency(costs.average_cost_per_request)}
                                </h3>
                            </div>
                            <div className="h-12 w-12 rounded-xl bg-purple-500/20 flex items-center justify-center">
                                <TrendingUp className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                            </div>
                        </div>
                    </Card>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                >
                    <Card className="p-6 bg-gradient-to-br from-orange-500/10 to-red-500/10 border-orange-500/20">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-muted-foreground font-medium">Models Used</p>
                                <h3 className="text-2xl font-bold text-orange-600 dark:text-orange-400 mt-2">
                                    {costs.costs_by_model.length}
                                </h3>
                            </div>
                            <div className="h-12 w-12 rounded-xl bg-orange-500/20 flex items-center justify-center">
                                <Activity className="w-6 h-6 text-orange-600 dark:text-orange-400" />
                            </div>
                        </div>
                    </Card>
                </motion.div>
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Daily Cost Trend */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                >
                    <Card className="p-6">
                        <h3 className="text-lg font-semibold mb-4">Daily Cost Trend</h3>
                        <ResponsiveContainer width="100%" height={300}>
                            <LineChart data={costs.costs_by_day}>
                                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                                <XAxis
                                    dataKey="date"
                                    className="text-xs"
                                    tickFormatter={(value) => {
                                        const date = new Date(value);
                                        return `${date.getMonth() + 1}/${date.getDate()}`;
                                    }}
                                />
                                <YAxis className="text-xs" tickFormatter={(value) => `$${value.toFixed(4)}`} />
                                <Tooltip
                                    contentStyle={{
                                        backgroundColor: 'hsl(var(--card))',
                                        border: '1px solid hsl(var(--border))',
                                        borderRadius: '8px'
                                    }}
                                    formatter={(value: number) => [formatCurrency(value), 'Cost']}
                                />
                                <Line
                                    type="monotone"
                                    dataKey="cost_usd"
                                    stroke="hsl(var(--primary))"
                                    strokeWidth={2}
                                    dot={{ fill: 'hsl(var(--primary))' }}
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    </Card>
                </motion.div>

                {/* Cost by Model */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                >
                    <Card className="p-6">
                        <h3 className="text-lg font-semibold mb-4">Cost by Model</h3>
                        <ResponsiveContainer width="100%" height={300}>
                            <BarChart data={costs.costs_by_model}>
                                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                                <XAxis dataKey="model" className="text-xs" />
                                <YAxis className="text-xs" tickFormatter={(value) => `$${value.toFixed(4)}`} />
                                <Tooltip
                                    contentStyle={{
                                        backgroundColor: 'hsl(var(--card))',
                                        border: '1px solid hsl(var(--border))',
                                        borderRadius: '8px'
                                    }}
                                    formatter={(value: number) => [formatCurrency(value), 'Cost']}
                                />
                                <Bar dataKey="cost_usd" fill="hsl(var(--primary))" radius={[8, 8, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </Card>
                </motion.div>
            </div>

            {/* Model Details Table */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
            >
                <Card className="p-6">
                    <h3 className="text-lg font-semibold mb-4">Model Usage Details</h3>
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="border-b border-border">
                                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Model</th>
                                    <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">Requests</th>
                                    <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">Tokens</th>
                                    <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">Total Cost</th>
                                    <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">Avg Cost</th>
                                </tr>
                            </thead>
                            <tbody>
                                {costs.costs_by_model.map((model, index) => (
                                    <tr key={index} className="border-b border-border/50 hover:bg-muted/50 transition-colors">
                                        <td className="py-3 px-4">
                                            <span className="font-mono text-sm">{model.model}</span>
                                        </td>
                                        <td className="text-right py-3 px-4 text-sm">
                                            {formatNumber(model.requests)}
                                        </td>
                                        <td className="text-right py-3 px-4 text-sm">
                                            {formatNumber(model.tokens)}
                                        </td>
                                        <td className="text-right py-3 px-4 text-sm font-medium">
                                            {formatCurrency(model.cost_usd)}
                                        </td>
                                        <td className="text-right py-3 px-4 text-sm text-muted-foreground">
                                            {formatCurrency(model.cost_usd / model.requests)}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </Card>
            </motion.div>
        </div>
    );
}
