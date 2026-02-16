'use client';

import { SalesIntelligence } from "@/types/complete-profile";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Building2, TrendingUp, Users, Target, Zap, AlertCircle } from "lucide-react";
import { motion } from "framer-motion";

interface SalesIntelligenceSectionProps {
    intelligence: SalesIntelligence;
}

const severityColors = {
    HIGH: "bg-red-500/10 dark:bg-red-500/20 text-red-600 dark:text-red-400 border-red-500/30",
    MEDIUM: "bg-yellow-500/10 dark:bg-yellow-500/20 text-yellow-600 dark:text-yellow-400 border-yellow-500/30",
    LOW: "bg-blue-500/10 dark:bg-blue-500/20 text-blue-600 dark:text-blue-400 border-blue-500/30",
};

const urgencyColors = {
    HIGH: "text-red-600 dark:text-red-400",
    MEDIUM: "text-yellow-600 dark:text-yellow-400",
    LOW: "text-blue-600 dark:text-blue-400",
};

export function SalesIntelligenceSection({ intelligence }: SalesIntelligenceSectionProps) {
    return (
        <div className="space-y-6">
            {/* Company Overview */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-500/10 via-teal-500/10 to-cyan-500/10 dark:from-emerald-500/20 dark:via-teal-500/20 dark:to-cyan-500/20 border border-border p-6 shadow-elevated"
            >
                <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 dark:bg-emerald-500/20 blur-3xl rounded-full" />
                <div className="relative">
                    <div className="flex items-center gap-2 mb-3">
                        <Building2 className="w-5 h-5 text-emerald-500" />
                        <Badge className="bg-emerald-500/10 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-300 border-emerald-500/30">
                            {intelligence.company_stage.toUpperCase()}
                        </Badge>
                    </div>
                    <p className="text-foreground leading-relaxed">
                        {intelligence.company_overview}
                    </p>
                </div>
            </motion.div>

            {/* Pain Points */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
            >
                <Card className="bg-card border-border backdrop-blur-xl shadow-elevated">
                    <CardHeader>
                        <CardTitle className="text-foreground flex items-center gap-2">
                            <AlertCircle className="w-5 h-5 text-red-500" />
                            Pain Points
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {intelligence.pain_points.map((pain, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.2 + i * 0.1 }}
                                    className="p-4 bg-secondary rounded-xl border border-border"
                                >
                                    <div className="flex items-start justify-between mb-3">
                                        <h4 className="text-foreground font-medium flex-1">{pain.pain_point}</h4>
                                        <Badge className={`${severityColors[pain.severity]} border ml-3`}>
                                            {pain.severity}
                                        </Badge>
                                    </div>

                                    {pain.evidence.length > 0 && (
                                        <div className="space-y-1.5">
                                            <span className="text-xs text-muted-foreground uppercase">Evidence:</span>
                                            {pain.evidence.map((evidence, j) => (
                                                <p key={j} className="text-sm text-muted-foreground flex items-start gap-2">
                                                    <span className="text-muted-foreground/50 mt-1">•</span>
                                                    <span>{evidence}</span>
                                                </p>
                                            ))}
                                        </div>
                                    )}
                                </motion.div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </motion.div>

            {/* Buying Signals */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
            >
                <Card className="bg-card border-border backdrop-blur-xl shadow-elevated">
                    <CardHeader>
                        <CardTitle className="text-foreground flex items-center gap-2">
                            <Zap className="w-5 h-5 text-yellow-500" />
                            Buying Signals
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="grid md:grid-cols-2 gap-4">
                            <div className="p-4 bg-secondary rounded-lg border border-border">
                                <span className="text-xs text-muted-foreground uppercase">Buying Urgency</span>
                                <p className={`text-lg font-semibold mt-1 ${urgencyColors[intelligence.buying_signals.buying_urgency]}`}>
                                    {intelligence.buying_signals.buying_urgency}
                                </p>
                            </div>

                            <div className="p-4 bg-secondary rounded-lg border border-border">
                                <span className="text-xs text-muted-foreground uppercase">Budget Likelihood</span>
                                <p className={`text-lg font-semibold mt-1 ${urgencyColors[intelligence.buying_signals.budget_likelihood]}`}>
                                    {intelligence.buying_signals.budget_likelihood}
                                </p>
                            </div>
                        </div>

                        <div>
                            <span className="text-xs text-muted-foreground uppercase mb-2 block">Active Signals:</span>
                            <div className="flex flex-wrap gap-2">
                                {intelligence.buying_signals.active_signals.map((signal, i) => (
                                    <Badge key={i} className="bg-yellow-500/10 dark:bg-yellow-500/20 text-yellow-600 dark:text-yellow-300 border-yellow-500/30">
                                        {signal.replace("_", " ")}
                                    </Badge>
                                ))}
                            </div>
                        </div>

                        {intelligence.buying_signals.signal_details.length > 0 && (
                            <div>
                                <span className="text-xs text-muted-foreground uppercase mb-2 block">Details:</span>
                                <ul className="space-y-1.5">
                                    {intelligence.buying_signals.signal_details.map((detail, i) => (
                                        <li key={i} className="text-sm text-foreground flex items-start gap-2">
                                            <span className="text-yellow-500 mt-1">•</span>
                                            <span>{detail}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </motion.div>

            {/* Competitive Landscape & Stakeholders */}
            <div className="grid md:grid-cols-2 gap-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                >
                    <Card className="bg-card border-border backdrop-blur-xl h-full shadow-elevated">
                        <CardHeader>
                            <CardTitle className="text-foreground text-lg">Competitive Landscape</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                            <div>
                                <span className="text-xs text-muted-foreground uppercase">Competitive Pressure</span>
                                <Badge className={`mt-1 ${urgencyColors[intelligence.competitive_landscape.competitive_pressure]} bg-secondary border-border`}>
                                    {intelligence.competitive_landscape.competitive_pressure}
                                </Badge>
                            </div>

                            <div>
                                <span className="text-xs text-muted-foreground uppercase mb-2 block">Direct Competitors:</span>
                                <div className="flex flex-wrap gap-2">
                                    {intelligence.competitive_landscape.direct_competitors.map((comp, i) => (
                                        <Badge key={i} variant="outline" className="border-border text-muted-foreground">
                                            {comp}
                                        </Badge>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <span className="text-xs text-muted-foreground uppercase mb-2 block">Differentiation Needs:</span>
                                <ul className="space-y-1">
                                    {intelligence.competitive_landscape.differentiation_needs.map((need, i) => (
                                        <li key={i} className="text-sm text-foreground flex items-start gap-2">
                                            <span className="text-cyan-500 mt-1">•</span>
                                            <span>{need}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </CardContent>
                    </Card>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                >
                    <Card className="bg-card border-border backdrop-blur-xl h-full shadow-elevated">
                        <CardHeader>
                            <CardTitle className="text-foreground text-lg flex items-center gap-2">
                                <Users className="w-5 h-5 text-accent" />
                                Key Stakeholders
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                            <div>
                                <span className="text-xs text-muted-foreground uppercase">Primary Decision Maker</span>
                                <p className="text-foreground font-medium mt-1">{intelligence.key_stakeholders.primary_decision_maker}</p>
                            </div>

                            <div>
                                <span className="text-xs text-muted-foreground uppercase">Decision Making Style</span>
                                <Badge className="mt-1 bg-accent/10 dark:bg-accent/20 text-accent border-accent/30">
                                    {intelligence.key_stakeholders.decision_making_style.replace("_", " ").toUpperCase()}
                                </Badge>
                            </div>

                            <div>
                                <span className="text-xs text-muted-foreground uppercase mb-2 block">Influencers:</span>
                                <div className="flex flex-wrap gap-2">
                                    {intelligence.key_stakeholders.influencers.map((influencer, i) => (
                                        <Badge key={i} variant="outline" className="border-border text-muted-foreground">
                                            {influencer}
                                        </Badge>
                                    ))}
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </motion.div>
            </div>

            {/* Value Proposition */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
            >
                <Card className="bg-card border-border backdrop-blur-xl shadow-elevated">
                    <CardHeader>
                        <CardTitle className="text-foreground flex items-center gap-2">
                            <Target className="w-5 h-5 text-green-500" />
                            Value Proposition
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="p-4 bg-gradient-to-r from-green-500/10 to-emerald-500/10 dark:from-green-500/20 dark:to-emerald-500/20 rounded-xl border border-green-500/30">
                            <h4 className="text-sm font-semibold text-green-600 dark:text-green-400 mb-2">Primary Value Proposition</h4>
                            <p className="text-foreground font-medium">{intelligence.value_proposition.primary_value_prop}</p>
                        </div>

                        <div>
                            <h4 className="text-sm font-semibold text-muted-foreground mb-2">Supporting Benefits:</h4>
                            <ul className="space-y-1.5">
                                {intelligence.value_proposition.supporting_benefits.map((benefit, i) => (
                                    <li key={i} className="text-sm text-foreground flex items-start gap-2">
                                        <span className="text-green-500 mt-1">✓</span>
                                        <span>{benefit}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div>
                            <h4 className="text-sm font-semibold text-muted-foreground mb-2">Proof Points:</h4>
                            <ul className="space-y-1.5">
                                {intelligence.value_proposition.proof_points.map((proof, i) => (
                                    <li key={i} className="text-sm text-foreground flex items-start gap-2">
                                        <span className="text-emerald-500 mt-1">•</span>
                                        <span>{proof}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </CardContent>
                </Card>
            </motion.div>

            {/* Outreach Strategy */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
            >
                <Card className="bg-card border-border backdrop-blur-xl shadow-elevated">
                    <CardHeader>
                        <CardTitle className="text-foreground flex items-center gap-2">
                            <TrendingUp className="w-5 h-5 text-primary" />
                            Outreach Strategy
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="grid md:grid-cols-2 gap-4">
                            <div className="p-4 bg-secondary rounded-lg border border-border">
                                <span className="text-xs text-muted-foreground uppercase">Deal Complexity</span>
                                <p className="text-foreground font-medium mt-1">{intelligence.deal_complexity}</p>
                            </div>

                            <div className="p-4 bg-secondary rounded-lg border border-border">
                                <span className="text-xs text-muted-foreground uppercase">Estimated Deal Size</span>
                                <p className="text-foreground font-medium mt-1">{intelligence.estimated_deal_size}</p>
                            </div>
                        </div>

                        <div className="p-4 bg-primary/10 dark:bg-primary/20 rounded-xl border border-primary/30">
                            <h4 className="text-sm font-semibold text-primary mb-2">Best Entry Point</h4>
                            <p className="text-foreground">{intelligence.outreach_strategy.best_entry_point}</p>
                        </div>

                        <div className="p-4 bg-accent/10 dark:bg-accent/20 rounded-xl border border-accent/30">
                            <h4 className="text-sm font-semibold text-accent mb-2">Messaging Angle</h4>
                            <p className="text-foreground">{intelligence.outreach_strategy.messaging_angle}</p>
                        </div>

                        <div className="p-4 bg-pink-500/10 dark:bg-pink-500/20 rounded-xl border border-pink-500/30">
                            <h4 className="text-sm font-semibold text-pink-600 dark:text-pink-400 mb-2">Timing Recommendation</h4>
                            <p className="text-foreground">{intelligence.outreach_strategy.timing_recommendation}</p>
                        </div>

                        <div>
                            <span className="text-xs text-muted-foreground uppercase mb-2 block">Recommended Channels:</span>
                            <div className="flex flex-wrap gap-2">
                                {intelligence.outreach_strategy.channels.map((channel, i) => (
                                    <Badge key={i} className="bg-primary/10 dark:bg-primary/20 text-primary border-primary/30">
                                        {channel}
                                    </Badge>
                                ))}
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </motion.div>
        </div>
    );
}
