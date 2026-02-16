'use client';

import { Suspense, useState } from "react";
import { Profile } from "@/types";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download, ExternalLink, Brain, Rocket, Building2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function ProfileView({ profile }: { profile: Profile }) {
    const norm = profile.normalized_profile;
    const [activeTab, setActiveTab] = useState("analysis");

    if (!norm) return (
        <div className="flex items-center justify-center min-h-[50vh]">
            <span className="animate-pulse text-zinc-500">Loading Profile Data...</span>
        </div>
    );

    const tabs = [
        { id: "analysis", label: "Psychology", icon: Brain },
        { id: "pitch", label: "Sales Pitch", icon: Rocket },
        { id: "company", label: "Company Intel", icon: Building2 },
    ];

    return (
        <div className="space-y-8 max-w-7xl mx-auto">
            {/* Premium Header Card */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="relative overflow-hidden rounded-3xl bg-zinc-900 border border-white/5 p-8 shadow-2xl"
            >
                <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-600/10 blur-3xl rounded-full -translate-y-1/2 translate-x-1/2" />

                <div className="relative flex flex-col md:flex-row md:items-start md:justify-between gap-6">
                    <div className="flex items-center gap-6">
                        <div className="h-24 w-24 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 p-[2px] shadow-lg shadow-indigo-500/20">
                            <div className="h-full w-full rounded-[14px] bg-zinc-950 flex items-center justify-center overflow-hidden">
                                {norm.profile_photo ? (
                                    <img
                                        src={norm.profile_photo}
                                        alt={norm.full_name}
                                        className="w-full h-full object-cover"
                                    />
                                ) : (
                                    <span className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-br from-indigo-400 to-white">
                                        {norm.full_name?.charAt(0)}
                                    </span>
                                )}
                            </div>
                        </div>

                        <div className="space-y-2">
                            <h1 className="text-3xl font-bold text-white tracking-tight">{norm.full_name}</h1>
                            <div className="flex items-center gap-2 text-zinc-400 text-lg">
                                <span className="text-white font-medium">{norm.current_title}</span>
                                <span className="opacity-50">at</span>
                                <span className="text-indigo-400">{norm.current_company}</span>
                            </div>
                            <div className="flex items-center gap-4 text-sm text-zinc-500 pt-1">
                                <span>{norm.location}</span>
                                <span className="h-1 w-1 rounded-full bg-zinc-700" />
                                <a href={norm.linkedin_url || '#'} target="_blank" className="text-indigo-400 hover:text-indigo-300 transition-colors flex items-center gap-1.5 font-medium">
                                    LinkedIn <ExternalLink className="h-3.5 w-3.5" />
                                </a>
                            </div>
                        </div>
                    </div>

                    <div className="flex gap-3">
                        <Button variant="outline" className="border-white/10 hover:bg-white/5 text-zinc-300">
                            <Download className="mr-2 h-4 w-4" /> Export PDF
                        </Button>
                    </div>
                </div>
            </motion.div>

            {/* Animated Tabs */}
            <div className="space-y-6">
                <div className="flex p-1 bg-zinc-900/50 backdrop-blur-md rounded-xl border border-white/5 w-fit">
                    {tabs.map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`relative px-6 py-2.5 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 ${activeTab === tab.id ? "text-white" : "text-zinc-500 hover:text-zinc-300"}`}
                        >
                            {activeTab === tab.id && (
                                <motion.div
                                    layoutId="activeTab"
                                    className="absolute inset-0 bg-white/10 border border-white/5 rounded-lg shadow-sm"
                                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                />
                            )}
                            <tab.icon className="w-4 h-4 relative z-10" />
                            <span className="relative z-10">{tab.label}</span>
                        </button>
                    ))}
                </div>

                <div className="relative">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeTab}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.2 }}
                        >
                            {activeTab === 'analysis' && (
                                <div className="grid md:grid-cols-2 gap-6">
                                    <Card className="bg-zinc-900/50 border-white/5 backdrop-blur-xl">
                                        <CardHeader><CardTitle className="text-white">Personality Analysis</CardTitle></CardHeader>
                                        <CardContent>
                                            <p className="text-zinc-400 leading-relaxed">
                                                Based on their public profile, {norm.full_name} likely values <span className="text-indigo-400 font-semibold">innovation</span> and <span className="text-purple-400 font-semibold">data-driven results</span>.
                                                Their tone is direct and professional.
                                            </p>
                                            <div className="mt-6 space-y-3">
                                                <div className="flex justify-between items-center text-sm">
                                                    <span className="text-zinc-500">Openness</span>
                                                    <div className="w-32 h-2 bg-zinc-800 rounded-full overflow-hidden">
                                                        <div className="h-full bg-indigo-500 w-[85%]" />
                                                    </div>
                                                </div>
                                                <div className="flex justify-between items-center text-sm">
                                                    <span className="text-zinc-500">Conscientiousness</span>
                                                    <div className="w-32 h-2 bg-zinc-800 rounded-full overflow-hidden">
                                                        <div className="h-full bg-purple-500 w-[70%]" />
                                                    </div>
                                                </div>
                                                <div className="flex justify-between items-center text-sm">
                                                    <span className="text-zinc-500">Extraversion</span>
                                                    <div className="w-32 h-2 bg-zinc-800 rounded-full overflow-hidden">
                                                        <div className="h-full bg-emerald-500 w-[50%]" />
                                                    </div>
                                                </div>
                                            </div>
                                        </CardContent>
                                    </Card>

                                    <Card className="bg-zinc-900/50 border-white/5 backdrop-blur-xl">
                                        <CardHeader><CardTitle className="text-white">Communication Guide</CardTitle></CardHeader>
                                        <CardContent className="space-y-4">
                                            <div className="p-3 bg-indigo-500/10 border border-indigo-500/20 rounded-lg">
                                                <h4 className="text-sm font-semibold text-indigo-400 mb-1">Do's</h4>
                                                <ul className="text-sm text-zinc-400 list-disc list-inside space-y-1">
                                                    <li>Be concise and get straight to the point</li>
                                                    <li>Use data to back up your claims</li>
                                                    <li>Focus on ROI and efficiency</li>
                                                </ul>
                                            </div>
                                            <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-lg">
                                                <h4 className="text-sm font-semibold text-red-400 mb-1">Dont's</h4>
                                                <ul className="text-sm text-zinc-400 list-disc list-inside space-y-1">
                                                    <li>Don't use overly flowery language</li>
                                                    <li>Don't be vague about pricing or timelines</li>
                                                </ul>
                                            </div>
                                        </CardContent>
                                    </Card>
                                </div>
                            )}
                            {activeTab === 'pitch' && (
                                <Card className="bg-zinc-900/50 border-white/5 backdrop-blur-xl">
                                    <CardHeader><CardTitle className="text-white">Recommended Pitch Angle</CardTitle></CardHeader>
                                    <CardContent>
                                        <div className="p-4 bg-gradient-to-r from-zinc-900 to-black rounded-xl border border-white/10">
                                            <h3 className="text-lg font-medium text-white mb-2">"Accelerate {norm.current_company}'s Roadmap"</h3>
                                            <p className="text-zinc-400 text-sm leading-relaxed mb-4">
                                                Hi {norm.full_name}, noticed you're leading engineering at {norm.current_company}. With your background in scaling teams, I thought you'd be interested in how we help technical leaders reduce onboarding time by 40%.
                                            </p>
                                            <Button size="sm" variant="premium">Copy to Clipboard</Button>
                                        </div>
                                    </CardContent>
                                </Card>
                            )}
                            {activeTab === 'company' && (
                                <Card className="bg-zinc-900/50 border-white/5 backdrop-blur-xl">
                                    <CardHeader><CardTitle className="text-white">Company Intelligence</CardTitle></CardHeader>
                                    <CardContent>
                                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                            <div className="p-4 bg-zinc-950 rounded-lg border border-white/5">
                                                <p className="text-xs text-zinc-500 uppercase">Headquarters</p>
                                                <p className="text-white font-medium mt-1">San Francisco, CA</p>
                                            </div>
                                            <div className="p-4 bg-zinc-950 rounded-lg border border-white/5">
                                                <p className="text-xs text-zinc-500 uppercase">Employees</p>
                                                <p className="text-white font-medium mt-1">1,000 - 5,000</p>
                                            </div>
                                            <div className="p-4 bg-zinc-950 rounded-lg border border-white/5">
                                                <p className="text-xs text-zinc-500 uppercase">Industry</p>
                                                <p className="text-white font-medium mt-1">Technology</p>
                                            </div>
                                            <div className="p-4 bg-zinc-950 rounded-lg border border-white/5">
                                                <p className="text-xs text-zinc-500 uppercase">Revenue</p>
                                                <p className="text-white font-medium mt-1">$100M+</p>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            )}
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
}
