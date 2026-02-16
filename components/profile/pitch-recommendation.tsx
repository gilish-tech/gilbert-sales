'use client';

import { PitchRecommendation } from "@/types/complete-profile";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Rocket, Copy, CheckCircle2, Lightbulb } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";

interface PitchRecommendationProps {
    pitch: PitchRecommendation;
    prospectName?: string;
}

export function PitchRecommendationSection({ pitch, prospectName }: PitchRecommendationProps) {
    const [copiedPrimary, setCopiedPrimary] = useState(false);
    const [copiedAngles, setCopiedAngles] = useState<Record<number, boolean>>({});

    const copyToClipboard = async (text: string, type: 'primary' | number) => {
        await navigator.clipboard.writeText(text);

        if (type === 'primary') {
            setCopiedPrimary(true);
            setTimeout(() => setCopiedPrimary(false), 2000);
        } else {
            setCopiedAngles({ ...copiedAngles, [type]: true });
            setTimeout(() => {
                setCopiedAngles(prev => ({ ...prev, [type]: false }));
            }, 2000);
        }
    };

    return (
        <div className="space-y-6">
            {/* Headline */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary/10 via-accent/10 to-pink-500/10 dark:from-primary/20 dark:via-accent/20 dark:to-pink-500/20 border border-border p-6 shadow-elevated"
            >
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 dark:bg-primary/20 blur-3xl rounded-full" />
                <div className="relative">
                    <div className="flex items-center gap-2 mb-3">
                        <Rocket className="w-5 h-5 text-primary" />
                        <span className="text-sm font-semibold text-primary uppercase tracking-wide">Winning Strategy</span>
                    </div>
                    <h2 className="text-2xl font-bold text-foreground leading-relaxed">
                        {pitch.headline}
                    </h2>
                </div>
            </motion.div>

            {/* Primary Pitch Angle */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
            >
                <Card className="bg-card border-border backdrop-blur-xl overflow-hidden shadow-elevated">
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-accent to-pink-500" />

                    <CardHeader>
                        <CardTitle className="text-foreground flex items-center justify-between">
                            <span className="flex items-center gap-2">
                                <Lightbulb className="w-5 h-5 text-yellow-500 dark:text-yellow-400" />
                                Primary Pitch Angle
                            </span>
                            <Badge className="bg-yellow-500/10 dark:bg-yellow-500/20 text-yellow-600 dark:text-yellow-300 border-yellow-500/30">
                                {pitch.primary_pitch_angle.label}
                            </Badge>
                        </CardTitle>
                    </CardHeader>

                    <CardContent className="space-y-4">
                        <div className="p-4 bg-gradient-to-r from-secondary to-secondary/50 rounded-xl border border-border">
                            <h3 className="text-lg font-semibold text-foreground mb-2">Core Claim</h3>
                            <p className="text-foreground leading-relaxed">
                                {pitch.primary_pitch_angle.core_claim}
                            </p>
                        </div>

                        <div>
                            <h4 className="text-sm font-semibold text-muted-foreground mb-3">Why This Resonates:</h4>
                            <ul className="space-y-2">
                                {pitch.primary_pitch_angle.why_it_resonates_with_this_prospect.map((reason, i) => (
                                    <li key={i} className="flex items-start gap-3 p-3 bg-secondary rounded-lg border border-border">
                                        <span className="text-primary mt-0.5 shrink-0">✓</span>
                                        <span className="text-sm text-foreground">{reason}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <Button
                            onClick={() => copyToClipboard(pitch.primary_pitch_angle.core_claim, 'primary')}
                            className="w-full btn-premium text-primary-foreground"
                        >
                            {copiedPrimary ? (
                                <>
                                    <CheckCircle2 className="mr-2 h-4 w-4" />
                                    Copied to Clipboard!
                                </>
                            ) : (
                                <>
                                    <Copy className="mr-2 h-4 w-4" />
                                    Copy Pitch to Clipboard
                                </>
                            )}
                        </Button>
                    </CardContent>
                </Card>
            </motion.div>

            {/* Supporting Angles */}
            {pitch.supporting_angles.length > 0 && (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                >
                    <Card className="bg-card border-border backdrop-blur-xl shadow-elevated">
                        <CardHeader>
                            <CardTitle className="text-foreground">Supporting Angles</CardTitle>
                            <p className="text-sm text-muted-foreground mt-1">
                                Alternative approaches for different scenarios or objections
                            </p>
                        </CardHeader>
                        <CardContent>
                            <div className="grid gap-4">
                                {pitch.supporting_angles.map((angle, i) => (
                                    <motion.div
                                        key={i}
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: 0.3 + i * 0.1 }}
                                        className="p-4 bg-secondary rounded-xl border border-border hover:border-primary/50 transition-all group"
                                    >
                                        <div className="flex items-start justify-between mb-3">
                                            <Badge variant="outline" className="border-border text-muted-foreground">
                                                {angle.label}
                                            </Badge>
                                            <Button
                                                size="sm"
                                                variant="ghost"
                                                onClick={() => copyToClipboard(angle.core_claim, i)}
                                                className="opacity-0 group-hover:opacity-100 transition-opacity"
                                            >
                                                {copiedAngles[i] ? (
                                                    <CheckCircle2 className="h-4 w-4 text-green-500" />
                                                ) : (
                                                    <Copy className="h-4 w-4" />
                                                )}
                                            </Button>
                                        </div>

                                        <p className="text-sm text-foreground mb-3">
                                            {angle.core_claim}
                                        </p>

                                        <div className="pt-3 border-t border-border">
                                            <span className="text-xs text-muted-foreground uppercase">Use When:</span>
                                            <p className="text-sm text-muted-foreground mt-1 italic">
                                                {angle.use_when}
                                            </p>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </motion.div>
            )}
        </div>
    );
}
