'use client';

import { PsychologyProfile, DISCType, HBDIQuadrant, OCEANLevel } from "@/types/complete-profile";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Brain, Target, MessageSquare, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";

interface PsychologySectionProps {
    profile: PsychologyProfile;
}

const discColors: Record<DISCType, string> = {
    D: "bg-red-500/20 text-red-400 border-red-500/30",
    I: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
    S: "bg-green-500/20 text-green-400 border-green-500/30",
    C: "bg-blue-500/20 text-blue-400 border-blue-500/30",
    mixed: "bg-purple-500/20 text-purple-400 border-purple-500/30",
};

const hbdiColors: Record<HBDIQuadrant, string> = {
    analytical_blue: "from-blue-500 to-blue-600",
    practical_green: "from-green-500 to-green-600",
    relational_red: "from-red-500 to-red-600",
    experimental_yellow: "from-yellow-500 to-yellow-600",
};

const oceanLevelWidth: Record<OCEANLevel, string> = {
    low: "w-[33%]",
    medium: "w-[66%]",
    high: "w-full",
};

const oceanLevelColor: Record<OCEANLevel, string> = {
    low: "bg-zinc-600",
    medium: "bg-indigo-500",
    high: "bg-indigo-400",
};

export function PsychologySection({ profile }: PsychologySectionProps) {
    if (!profile) return null;

    return (
        <div className="space-y-6">
            {/* DISC Profile */}
            {profile.disc && (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                >
                    <Card className="bg-card border-border backdrop-blur-xl overflow-hidden shadow-elevated">
                        <CardHeader>
                            <CardTitle className="text-foreground flex items-center gap-2">
                                <Target className="w-5 h-5 text-primary" />
                                DISC Behavioral Profile
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-center gap-3">
                                {profile.disc.primary && (
                                    <Badge className={`${discColors[profile.disc.primary] || discColors.mixed} border px-4 py-2 text-lg font-bold`}>
                                        {profile.disc.primary}
                                    </Badge>
                                )}
                                {profile.disc.secondary && (
                                    <>
                                        <span className="text-zinc-500">+</span>
                                        <Badge className={`${discColors[profile.disc.secondary] || discColors.mixed} border px-3 py-1.5`}>
                                            {profile.disc.secondary}
                                        </Badge>
                                    </>
                                )}
                                <span className="ml-auto text-sm text-muted-foreground">
                                    {Math.round((profile.disc.confidence || 0) * 100)}% confidence
                                </span>
                            </div>

                            <div className="space-y-2">
                                <h4 className="text-sm font-semibold text-muted-foreground">Implications for Pitch:</h4>
                                <ul className="space-y-1.5">
                                    {profile.disc.implications_for_pitch?.map((implication, i) => (
                                        <li key={i} className="text-sm text-foreground flex items-start gap-2">
                                            <span className="text-primary mt-1">•</span>
                                            <span>{implication}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </CardContent>
                    </Card>
                </motion.div>
            )}

            {/* HBDI Thinking Preferences */}
            {profile.hbdi && (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                >
                    <Card className="bg-card border-border backdrop-blur-xl shadow-elevated">
                        <CardHeader>
                            <CardTitle className="text-foreground flex items-center gap-2">
                                <Brain className="w-5 h-5 text-accent" />
                                HBDI Thinking Preferences
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                {(Object.entries({
                                    analytical_blue: "Analytical",
                                    practical_green: "Practical",
                                    relational_red: "Relational",
                                    experimental_yellow: "Experimental",
                                }) as [HBDIQuadrant, string][]).map(([key, label]) => {
                                    const level = profile.hbdi[key];
                                    if (!level) return null;

                                    const isDominant = profile.hbdi.dominant_quadrants?.includes(key);

                                    return (
                                        <div
                                            key={key}
                                            className={`p-4 rounded-xl border transition-all ${isDominant
                                                ? `bg-linear-to-br ${hbdiColors[key]} border-white/20 shadow-lg`
                                                : "bg-secondary border-border"
                                                }`}
                                        >
                                            <div className="flex items-center justify-between mb-2">
                                                <span className={`text-sm font-medium ${isDominant ? "text-white" : "text-muted-foreground"}`}>
                                                    {label}
                                                </span>
                                                <Badge
                                                    variant="outline"
                                                    className={`text-xs ${isDominant ? "border-white/30 text-white" : "border-border text-muted-foreground"
                                                        }`}
                                                >
                                                    {level.toUpperCase()}
                                                </Badge>
                                            </div>
                                            {isDominant && (
                                                <span className="text-xs text-white/80">Dominant</span>
                                            )}
                                        </div>
                                    );
                                })}
                            </div>

                            <div className="space-y-2">
                                <h4 className="text-sm font-semibold text-muted-foreground">Implications for Pitch:</h4>
                                <ul className="space-y-1.5">
                                    {profile.hbdi.implications_for_pitch?.map((implication, i) => (
                                        <li key={i} className="text-sm text-foreground flex items-start gap-2">
                                            <span className="text-accent mt-1">•</span>
                                            <span>{implication}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </CardContent>
                    </Card>
                </motion.div>
            )}

            {/* OCEAN Personality Traits */}
            {profile.ocean && (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                >
                    <Card className="bg-card border-border backdrop-blur-xl shadow-elevated">
                        <CardHeader>
                            <CardTitle className="text-foreground flex items-center gap-2">
                                <TrendingUp className="w-5 h-5 text-emerald-400" />
                                OCEAN Personality Traits
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            {(Object.entries({
                                openness: "Openness to Experience",
                                conscientiousness: "Conscientiousness",
                                extraversion: "Extraversion",
                                agreeableness: "Agreeableness",
                                neuroticism: "Neuroticism",
                            }) as [keyof typeof profile.ocean, string][]).map(([key, label]) => {
                                const level = profile.ocean[key];
                                if (!level || Array.isArray(level)) return null;

                                return (
                                    <div key={key} className="space-y-2">
                                        <div className="flex items-center justify-between text-sm">
                                            <span className="text-foreground">{label}</span>
                                            <span className="text-muted-foreground uppercase text-xs">{level}</span>
                                        </div>
                                        <div className="h-2 bg-secondary rounded-full overflow-hidden">
                                            <motion.div
                                                initial={{ width: 0 }}
                                                animate={{ width: level === "low" ? "33%" : level === "medium" ? "66%" : "100%" }}
                                                transition={{ duration: 0.8, delay: 0.4 }}
                                                className={`h-full ${oceanLevelColor[level as OCEANLevel]} rounded-full`}
                                            />
                                        </div>
                                    </div>
                                );
                            })}

                            <div className="space-y-2 pt-2">
                                <h4 className="text-sm font-semibold text-muted-foreground">Implications for Pitch:</h4>
                                <ul className="space-y-1.5">
                                    {profile.ocean.implications_for_pitch?.map((implication, i) => (
                                        <li key={i} className="text-sm text-foreground flex items-start gap-2">
                                            <span className="text-emerald-400 mt-1">•</span>
                                            <span>{implication}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </CardContent>
                    </Card>
                </motion.div>
            )}

            {/* Decision Lens & Motivators */}
            <div className="grid md:grid-cols-2 gap-6">
                {profile.decision_lens && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                    >
                        <Card className="bg-card border-border backdrop-blur-xl h-full shadow-elevated">
                            <CardHeader>
                                <CardTitle className="text-foreground text-lg">Decision Drivers</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-3">
                                {profile.decision_lens.primary && (
                                    <div>
                                        <span className="text-xs text-muted-foreground uppercase">Primary</span>
                                        <Badge className="mt-1 bg-primary/10 dark:bg-primary/20 text-primary border-primary/30 text-sm">
                                            {profile.decision_lens.primary.toUpperCase()}
                                        </Badge>
                                    </div>
                                )}

                                {profile.decision_lens.secondary?.length > 0 && (
                                    <div>
                                        <span className="text-xs text-muted-foreground uppercase">Secondary</span>
                                        <div className="flex flex-wrap gap-2 mt-1">
                                            {profile.decision_lens.secondary.map((sec, i) => (
                                                <Badge key={i} variant="outline" className="border-border text-muted-foreground text-xs">
                                                    {sec}
                                                </Badge>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                <div className="pt-2">
                                    <h4 className="text-xs font-semibold text-muted-foreground uppercase mb-2">How to Frame Value:</h4>
                                    <ul className="space-y-1">
                                        {profile.decision_lens.how_to_frame_value?.map((value, i) => (
                                            <li key={i} className="text-sm text-foreground flex items-start gap-2">
                                                <span className="text-primary mt-1">•</span>
                                                <span>{value}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>
                )}

                {profile.motivators && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                    >
                        <Card className="bg-card border-border backdrop-blur-xl h-full shadow-elevated">
                            <CardHeader>
                                <CardTitle className="text-foreground text-lg">Motivators & Values</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-3">
                                {profile.motivators.risk_profile && (
                                    <div>
                                        <span className="text-xs text-muted-foreground uppercase">Risk Profile</span>
                                        <Badge className="mt-1 bg-accent/10 dark:bg-accent/20 text-accent border-accent/30 text-sm">
                                            {profile.motivators.risk_profile.replace("_", " ").toUpperCase()}
                                        </Badge>
                                    </div>
                                )}

                                <div>
                                    <h4 className="text-xs font-semibold text-muted-foreground uppercase mb-2">Cares About Most:</h4>
                                    <ul className="space-y-1">
                                        {profile.motivators.what_this_person_cares_about_most?.map((care, i) => (
                                            <li key={i} className="text-sm text-foreground flex items-start gap-2">
                                                <span className="text-accent mt-1">•</span>
                                                <span>{care}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>
                )}
            </div>

            {/* Communication Style */}
            {profile.communication_style && (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                >
                    <Card className="bg-card border-border backdrop-blur-xl shadow-elevated">
                        <CardHeader>
                            <CardTitle className="text-foreground flex items-center gap-2">
                                <MessageSquare className="w-5 h-5 text-cyan-400" />
                                Communication Style
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid md:grid-cols-2 gap-4">
                                <div>
                                    <span className="text-xs text-muted-foreground uppercase">Tone to Use</span>
                                    <div className="flex flex-wrap gap-2 mt-2">
                                        {profile.communication_style.tone_to_use?.map((tone, i) => (
                                            <Badge key={i} className="bg-cyan-500/20 text-cyan-300 border-cyan-500/30">
                                                {tone.replace("_", " ")}
                                            </Badge>
                                        ))}
                                    </div>
                                </div>

                                {profile.communication_style.message_length_preference && (
                                    <div>
                                        <span className="text-xs text-muted-foreground uppercase">Message Length</span>
                                        <Badge className="mt-2 bg-cyan-500/20 text-cyan-300 border-cyan-500/30">
                                            {profile.communication_style.message_length_preference.replace("_", " ")}
                                        </Badge>
                                    </div>
                                )}
                            </div>

                            <div>
                                <span className="text-xs text-muted-foreground uppercase">Preferred Content</span>
                                <div className="flex flex-wrap gap-2 mt-2">
                                    {profile.communication_style.preferred_content_type?.map((content, i) => (
                                        <Badge key={i} variant="outline" className="border-border text-muted-foreground">
                                            {content.replace("_", " ")}
                                        </Badge>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <h4 className="text-xs font-semibold text-muted-foreground uppercase mb-2">Mirroring Guidance:</h4>
                                <ul className="space-y-1">
                                    {profile.communication_style.mirroring_guidance?.map((guidance, i) => (
                                        <li key={i} className="text-sm text-foreground flex items-start gap-2">
                                            <span className="text-cyan-400 mt-1">•</span>
                                            <span>{guidance}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </CardContent>
                    </Card>
                </motion.div>
            )}
        </div>
    );
}
