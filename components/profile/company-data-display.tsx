'use client';

import { Card } from "@/components/ui/card";
import { Building2, TrendingUp, Users, DollarSign, Target, Lightbulb } from "lucide-react";
import { motion } from "framer-motion";

interface CompanyData {
    name?: string;
    website?: string;
    enriched_data?: any;
    description?: string;
    type?: string;
}

interface CompanyDataDisplayProps {
    company: CompanyData;
}

export function CompanyDataDisplay({ company }: CompanyDataDisplayProps) {
    // Handle both direct and nested enriched_data structures
    const enrichedData = company.enriched_data || company;
    const deepResearch = enrichedData?.deep_research;


    // Check if there is actual content in the deep research object
    const hasDeepResearch = deepResearch && (
        (deepResearch.financial_insights?.key_metrics?.length > 0) ||
        (deepResearch.investor_relations?.strategic_priorities?.length > 0) ||
        (deepResearch.executive_insights?.key_statements?.length > 0) ||
        (deepResearch.industry_stats?.market_trends?.length > 0) ||
        (deepResearch.competitor_analysis?.competitive_position?.length > 0)
    );
    const description = company.description || enrichedData?.description;

    // Debug logging
    console.log('🔍 Company Data:', {
        companyName: company.name,
        hasEnrichedData: !!company.enriched_data,
        enrichedDataKeys: company.enriched_data ? Object.keys(company.enriched_data) : [],
        hasDeepResearch,
        deepResearchKeys: deepResearch ? Object.keys(deepResearch) : []
    });

    return (
        <div className="space-y-6">
            {/* Company Header */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-start gap-4"
            >
                <div className="h-16 w-16 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
                    <Building2 className="w-8 h-8 text-white" />
                </div>
                <div className="flex-1">
                    <h2 className="text-2xl font-bold text-foreground">{company.name || 'Unknown Company'}</h2>
                    {company.website && (
                        <a
                            href={company.website}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm text-primary hover:underline"
                        >
                            {company.website}
                        </a>
                    )}
                    {description && (
                        <p className="text-sm text-muted-foreground mt-2">
                            {description}
                        </p>
                    )}
                </div>
            </motion.div>

            {!hasDeepResearch && (
                <Card className="p-6 bg-muted/50">
                    <p className="text-sm text-muted-foreground text-center">
                        Deep company research data not yet available. This will be populated after enrichment completes.
                    </p>
                </Card>
            )}

            {/* Financial Insights */}
            {deepResearch?.financial_insights && deepResearch.financial_insights.key_metrics?.length > 0 && (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                >
                    <Card className="p-6 bg-gradient-to-br from-green-500/10 to-emerald-500/10 border-green-500/20">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="h-10 w-10 rounded-lg bg-green-500/20 flex items-center justify-center">
                                <DollarSign className="w-5 h-5 text-green-600 dark:text-green-400" />
                            </div>
                            <h3 className="text-lg font-semibold">Financial Insights</h3>
                        </div>
                        <div className="space-y-2">
                            {deepResearch.financial_insights.key_metrics.slice(0, 10).map((metric: string, idx: number) => (
                                <p key={idx} className="text-sm text-muted-foreground leading-relaxed">
                                    • {metric}
                                </p>
                            ))}
                        </div>
                    </Card>
                </motion.div>
            )}

            {/* Strategic Priorities */}
            {deepResearch?.investor_relations && deepResearch.investor_relations.strategic_priorities?.length > 0 && (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                >
                    <Card className="p-6 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 border-blue-500/20">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="h-10 w-10 rounded-lg bg-blue-500/20 flex items-center justify-center">
                                <Target className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                            </div>
                            <h3 className="text-lg font-semibold">Strategic Priorities</h3>
                        </div>
                        <div className="space-y-2">
                            {deepResearch.investor_relations.strategic_priorities.slice(0, 10).map((priority: string, idx: number) => (
                                <p key={idx} className="text-sm text-muted-foreground leading-relaxed">
                                    • {priority}
                                </p>
                            ))}
                        </div>
                    </Card>
                </motion.div>
            )}

            {/* Executive Insights */}
            {deepResearch?.executive_insights && deepResearch.executive_insights.key_statements?.length > 0 && (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                >
                    <Card className="p-6 bg-gradient-to-br from-purple-500/10 to-pink-500/10 border-purple-500/20">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="h-10 w-10 rounded-lg bg-purple-500/20 flex items-center justify-center">
                                <Lightbulb className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                            </div>
                            <h3 className="text-lg font-semibold">Executive Insights</h3>
                        </div>
                        <div className="space-y-2">
                            {deepResearch.executive_insights.key_statements.slice(0, 10).map((statement: string, idx: number) => (
                                <p key={idx} className="text-sm text-muted-foreground leading-relaxed">
                                    • {statement}
                                </p>
                            ))}
                        </div>
                    </Card>
                </motion.div>
            )}

            {/* Industry Trends */}
            {deepResearch?.industry_stats && deepResearch.industry_stats.market_trends?.length > 0 && (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                >
                    <Card className="p-6 bg-gradient-to-br from-orange-500/10 to-red-500/10 border-orange-500/20">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="h-10 w-10 rounded-lg bg-orange-500/20 flex items-center justify-center">
                                <TrendingUp className="w-5 h-5 text-orange-600 dark:text-orange-400" />
                            </div>
                            <h3 className="text-lg font-semibold">Industry Trends</h3>
                        </div>
                        <div className="space-y-2">
                            {deepResearch.industry_stats.market_trends.slice(0, 10).map((trend: string, idx: number) => (
                                <p key={idx} className="text-sm text-muted-foreground leading-relaxed">
                                    • {trend}
                                </p>
                            ))}
                        </div>
                    </Card>
                </motion.div>
            )}

            {/* Competitive Position */}
            {deepResearch?.competitor_analysis && deepResearch.competitor_analysis.competitive_position?.length > 0 && (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                >
                    <Card className="p-6 bg-gradient-to-br from-indigo-500/10 to-violet-500/10 border-indigo-500/20">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="h-10 w-10 rounded-lg bg-indigo-500/20 flex items-center justify-center">
                                <Users className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                            </div>
                            <h3 className="text-lg font-semibold">Competitive Position</h3>
                        </div>
                        <div className="space-y-2">
                            {deepResearch.competitor_analysis.competitive_position.slice(0, 10).map((insight: string, idx: number) => (
                                <p key={idx} className="text-sm text-muted-foreground leading-relaxed">
                                    • {insight}
                                </p>
                            ))}
                        </div>
                    </Card>
                </motion.div>
            )}
        </div>
    );
}
