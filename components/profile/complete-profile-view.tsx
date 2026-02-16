'use client';

import { useEffect, useState, useMemo, useCallback } from "react";
import { CompleteProfileResponse, hasPersonalityData, hasSalesIntelligence, hasCompanyData, isPersonalityProfile } from "@/types/complete-profile";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Download, AlertCircle, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { ProspectInfoSection } from "./prospect-info";
import { CompanyDataSection } from "./company-data";
import { PsychologySection } from "./psychology-section";
import { PitchRecommendationSection } from "./pitch-recommendation";
import { SalesIntelligenceSection } from "./sales-intelligence";
import { OutreachMessagesCard } from "@/components/OutreachMessagesCard";
import { exportProfilePdf, exportProfileJson } from "@/actions/profiles";
import { Skeleton } from "@/components/ui/skeleton";

interface CompleteProfileViewProps {
    profileId: string;
    initialData?: CompleteProfileResponse;
}

const handleExport = async (profileId: string, format: 'pdf' | 'json', setExporting?: (val: boolean) => void) => {
    try {
        setExporting?.(true);

        console.log(`Exporting ${format.toUpperCase()} for profile ${profileId}...`);

        let result;
        if (format === 'pdf') {
            result = await exportProfilePdf(profileId);
        } else {
            result = await exportProfileJson(profileId);
        }

        if (result.error) {
            throw new Error(result.error);
        }

        if (!result.success) {
            throw new Error('Export failed');
        }

        // Download the file
        if (format === 'pdf') {
            // Convert base64 back to blob
            const binaryString = atob(result.data);
            const bytes = new Uint8Array(binaryString.length);
            for (let i = 0; i < binaryString.length; i++) {
                bytes[i] = binaryString.charCodeAt(i);
            }
            const blob = new Blob([bytes], { type: 'application/pdf' });

            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `profile_${profileId}.pdf`;
            document.body.appendChild(a);
            a.click();
            window.URL.revokeObjectURL(url);
            document.body.removeChild(a);
            console.log('PDF downloaded successfully');
        } else {
            const blob = new Blob([JSON.stringify(result.data, null, 2)], { type: 'application/json' });
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `profile_${profileId}.json`;
            document.body.appendChild(a);
            a.click();
            window.URL.revokeObjectURL(url);
            document.body.removeChild(a);
            console.log('JSON downloaded successfully');
        }

        setExporting?.(false);
    } catch (error: any) {
        console.error('Export failed:', error);
        alert(`Export failed: ${error.message}`);
        setExporting?.(false);
    }
};

export function CompleteProfileView({ profileId, initialData }: CompleteProfileViewProps) {
    const [profile, setProfile] = useState<CompleteProfileResponse | null>(initialData || null);
    const [loading, setLoading] = useState(!initialData);
    const [error, setError] = useState<string | null>(null);
    const [activeTab, setActiveTab] = useState<string>("overview");
    const [exportingPdf, setExportingPdf] = useState(false);

    useEffect(() => {
        if (!initialData) {
            fetchProfile();
        }

        // Poll for updates if processing or pending
        let intervalId: NodeJS.Timeout;
        if (profile?.status === 'processing' || profile?.status === 'pending') {
            intervalId = setInterval(() => {
                fetchProfile(true); // silent update
            }, 2000);
        }

        return () => {
            if (intervalId) clearInterval(intervalId);
        };
    }, [profileId, profile?.status]);

    const fetchProfile = async (isSilent = false) => {
        try {
            if (!isSilent) setLoading(true);
            // Add timestamp to prevent browser caching
            const response = await fetch(`/api/profiles/${profileId}/complete?t=${Date.now()}`);
            if (!response.ok) throw new Error('Failed to fetch profile');
            const data = await response.json();

            // Only update if data actually changed to avoid unnecessary re-renders
            if (JSON.stringify(data) !== JSON.stringify(profile)) {
                setProfile(data);

                // Set initial tab based on profile type
                // Only set if activeTab is overview (first load) or we just transitioned from processing -> finished
                if ((data.status === 'completed' && profile?.status !== 'completed') || activeTab === 'overview') {
                    if (data.profile_type === "personality") {
                        setActiveTab("psychology");
                    } else {
                        setActiveTab("sales");
                    }
                }
            }
        } catch (err: any) {
            setError(err.message);
        } finally {
            if (!isSilent) setLoading(false);
        }
    };

    // Loading state
    if (loading) {
        return (
            <div className="space-y-8 max-w-7xl mx-auto pb-12">
                {/* Header Skeleton */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                        <Skeleton className="h-8 w-40" />
                        <Skeleton className="h-8 w-24" />
                    </div>
                    <Skeleton className="h-10 w-32" />
                </div>

                {/* Profile Card Skeleton (Prospect/Company) */}
                <div className="rounded-3xl border border-border bg-card p-8 shadow-sm">
                    <div className="flex flex-col md:flex-row gap-8 items-start">
                        <Skeleton className="h-32 w-32 rounded-full" />
                        <div className="space-y-4 flex-1 w-full">
                            <Skeleton className="h-10 w-3/4" />
                            <Skeleton className="h-6 w-1/2" />
                            <div className="flex gap-2 pt-2">
                                <Skeleton className="h-8 w-24 rounded-full" />
                                <Skeleton className="h-8 w-24 rounded-full" />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Tabs Skeleton */}
                <div className="flex gap-2">
                    <Skeleton className="h-10 w-32" />
                    <Skeleton className="h-10 w-32" />
                    <Skeleton className="h-10 w-32" />
                </div>

                {/* Content Skeleton */}
                <div className="grid md:grid-cols-2 gap-6">
                    <Skeleton className="h-64 w-full rounded-2xl" />
                    <Skeleton className="h-64 w-full rounded-2xl" />
                </div>
            </div>
        );
    }

    // Error state
    if (error || !profile) {
        return (
            <div className="flex items-center justify-center min-h-[50vh]">
                <div className="text-center space-y-4 max-w-md">
                    <AlertCircle className="w-12 h-12 text-red-500 mx-auto" />
                    <h3 className="text-xl font-semibold text-white">Failed to Load Profile</h3>
                    <p className="text-zinc-400">{error || "Profile not found"}</p>
                    <Button onClick={() => fetchProfile()} variant="outline">
                        Try Again
                    </Button>
                </div>
            </div>
        );
    }

    // Processing/Pending state
    if (!profile.status || profile.status === "processing" || profile.status === "pending") {
        return (
            <div className="flex items-center justify-center min-h-[60vh]">
                <div className="w-full max-w-md bg-card/50 backdrop-blur-sm border border-border rounded-2xl p-8 shadow-2xl">
                    <div className="text-center space-y-6">
                        <div className="relative mx-auto w-24 h-24">
                            <div className="absolute inset-0 rounded-full border-t-4 border-r-4 border-indigo-500 animate-spin" />
                            <div className="absolute inset-2 rounded-full border-b-4 border-l-4 border-purple-500 animate-spin-reverse" />
                            <div className="absolute inset-0 flex items-center justify-center">
                                <Loader2 className="w-10 h-10 text-white animate-pulse" />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <h3 className="text-2xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent animate-pulse">
                                Analyzing Profile
                            </h3>
                            <p className="text-zinc-400 text-sm">
                                Gathering insights from LinkedIn and Company Data...
                            </p>
                        </div>

                        <div className="space-y-3 pt-4 text-left">
                            <div className="flex items-center gap-3 text-sm text-zinc-300">
                                <div className={`w-2 h-2 rounded-full ${profile.status !== 'pending' ? 'bg-green-500' : 'bg-yellow-500 animate-pulse'}`} />
                                <span>Scraping LinkedIn Profile</span>
                            </div>
                            <div className="flex items-center gap-3 text-sm text-zinc-300">
                                <div className={`w-2 h-2 rounded-full ${profile.has_company_data ? 'bg-green-500' : 'bg-zinc-700'}`} />
                                <span>Enriching Company Data</span>
                            </div>
                            <div className="flex items-center gap-3 text-sm text-zinc-300">
                                <div className={`w-2 h-2 rounded-full bg-zinc-700`} />
                                <span>Generating AI Personality Brief</span>
                            </div>
                        </div>

                        <div className="pt-4">
                            <Button onClick={() => fetchProfile(false)} variant="ghost" size="sm" className="text-zinc-500 hover:text-white">
                                <Loader2 className="w-3 h-3 mr-2" />
                                Checking status...
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    // Failed state
    if (profile.status === "failed") {
        return (
            <div className="flex items-center justify-center min-h-[50vh]">
                <div className="text-center space-y-4 max-w-md">
                    <AlertCircle className="w-12 h-12 text-red-500 mx-auto" />
                    <h3 className="text-xl font-semibold text-white">Processing Failed</h3>
                    <p className="text-zinc-400">{profile.error_message || "An error occurred during processing"}</p>
                    <Badge className="bg-red-500/20 text-red-300 border-red-500/30">
                        FAILED
                    </Badge>
                </div>
            </div>
        );
    }

    // Determine available tabs
    const tabs = useMemo(() => {
        if (!profile) return [];
        const t = [];
        if (isPersonalityProfile(profile)) {
            t.push({ id: "psychology", label: "Psychology Profile" });
            t.push({ id: "pitch", label: "Pitch Strategy" });
        }
        if (hasSalesIntelligence(profile)) {
            t.push({ id: "sales", label: "Sales Intelligence" });
        }
        if (hasCompanyData(profile)) {
            t.push({ id: "company", label: "Company Data" });
        }
        if (profile.has_outreach_message && profile.outreach_message) {
            t.push({ id: "outreach", label: "Outreach Messages" });
        }
        return t;
    }, [profile]);

    // Automatically select first tab if current tab is not in list
    useEffect(() => {
        if (tabs.length > 0) {
            const currentTabExists = tabs.some(t => t.id === activeTab);
            if (!currentTabExists || activeTab === "overview") {
                setActiveTab(tabs[0].id);
            }
        }
    }, [tabs, activeTab]);

    return (
        <div className="space-y-8 max-w-7xl mx-auto pb-12">
            {/* Profile Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                    <Badge className={`${profile.profile_type === "personality"
                        ? "bg-primary/10 dark:bg-primary/20 text-primary dark:text-primary border-primary/30"
                        : "bg-emerald-500/10 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-300 border-emerald-500/30"
                        }`}>
                        {profile.profile_type === "personality" ? "Personality Profile" : "Company Sales Intelligence"}
                    </Badge>
                    <Badge variant="outline" className="border-border text-muted-foreground">
                        {profile.status.toUpperCase()}
                    </Badge>
                </div>

                <div className="flex items-center gap-2">
                    <Button
                        variant="outline"
                        className="border-border hover:bg-secondary"
                        onClick={() => handleExport(profileId, 'pdf', setExportingPdf)}
                        disabled={exportingPdf}
                    >
                        {exportingPdf ? (
                            <>
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                Exporting...
                            </>
                        ) : (
                            <>
                                <Download className="mr-2 h-4 w-4" />
                                Export PDF
                            </>
                        )}
                    </Button>
                </div>
            </div>

            {/* Prospect Info (for personality profiles) */}
            {isPersonalityProfile(profile) && profile.prospect && (
                <ProspectInfoSection prospect={profile.prospect} />
            )}

            {/* Company Info (for company-only profiles) */}
            {profile.profile_type === "company_sales" && (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="relative overflow-hidden rounded-3xl bg-card border border-border p-8 shadow-elevated"
                >
                    <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 dark:bg-emerald-500/20 blur-3xl rounded-full -translate-y-1/2 translate-x-1/2" />
                    <div className="relative">
                        <h1 className="text-3xl font-bold text-foreground tracking-tight mb-2">
                            {(() => {
                                // Try multiple sources for company name
                                let companyName = profile.company?.name || profile.normalized_data?.company_name;

                                // If still no name, extract from website URL
                                if (!companyName && profile.company?.website) {
                                    try {
                                        const url = new URL(profile.company.website);
                                        const domain = url.hostname.replace('www.', '');
                                        companyName = domain.split('.')[0];
                                        // Capitalize first letter
                                        companyName = companyName.charAt(0).toUpperCase() + companyName.slice(1);
                                    } catch (e) {
                                        companyName = "Company";
                                    }
                                }

                                return companyName || "Company";
                            })()}
                        </h1>
                        {profile.company?.website && (
                            <a
                                href={profile.company.website}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-emerald-600 dark:text-emerald-400 hover:text-emerald-500 dark:hover:text-emerald-300 transition-colors"
                            >
                                {profile.company.website}
                            </a>
                        )}
                    </div>
                </motion.div>
            )}

            {/* Tabs */}
            {tabs.length > 0 && (
                <div className="space-y-6">
                    <div className="flex p-1 bg-muted backdrop-blur-md rounded-xl border border-border w-full md:w-fit overflow-x-auto no-scrollbar">
                        {tabs.map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`relative px-6 py-2.5 rounded-lg text-sm font-medium transition-colors ${activeTab === tab.id ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                                    }`}
                            >
                                {activeTab === tab.id && (
                                    <motion.div
                                        layoutId="activeTab"
                                        className="absolute inset-0 bg-background border border-border rounded-lg shadow-sm"
                                        transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                    />
                                )}
                                <span className="relative z-10">{tab.label}</span>
                            </button>
                        ))}
                    </div>

                    {/* Tab Content */}
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeTab}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.2 }}
                        >
                            {activeTab === "psychology" && isPersonalityProfile(profile) && profile.psychology_profile && (
                                <PsychologySection profile={profile.psychology_profile} />
                            )}

                            {activeTab === "pitch" && isPersonalityProfile(profile) && profile.pitch_recommendation && (
                                <PitchRecommendationSection pitch={profile.pitch_recommendation} />
                            )}

                            {activeTab === "sales" && hasSalesIntelligence(profile) && profile.sales_intelligence && (
                                <SalesIntelligenceSection intelligence={profile.sales_intelligence} />
                            )}

                            {activeTab === "company" && hasCompanyData(profile) && profile.company && (
                                <CompanyDataSection company={profile.company} />
                            )}

                            {activeTab === "outreach" && profile.has_outreach_message && profile.outreach_message && (
                                <OutreachMessagesCard outreachMessage={profile.outreach_message} />
                            )}
                        </motion.div>
                    </AnimatePresence>
                </div>
            )}
        </div>
    );
}
