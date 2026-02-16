'use client';

import { FailedProfile } from "@/types/admin";
import { motion } from "framer-motion";
import { AlertCircle, ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
import Link from "next/link";

interface FailedProfilesProps {
    profiles: FailedProfile[];
    total: number;
    currentPage?: number;
    onPageChange?: (page: number) => void;
}

export function FailedProfiles({ profiles, total, currentPage = 0, onPageChange }: FailedProfilesProps) {
    const itemsPerPage = 20;
    const totalPages = Math.ceil(total / itemsPerPage);

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="rounded-2xl bg-card border border-border p-6"
        >
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-lg bg-destructive/10 p-[2px]">
                        <div className="h-full w-full rounded-[9px] bg-card flex items-center justify-center">
                            <AlertCircle className="w-5 h-5 text-destructive" />
                        </div>
                    </div>
                    <div>
                        <h3 className="text-lg font-bold text-foreground">Failed Profiles</h3>
                        <p className="text-xs text-muted-foreground">{total} failed profiles</p>
                    </div>
                </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
                <table className="w-full">
                    <thead>
                        <tr className="border-b border-border">
                            <th className="text-left py-3 px-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                                Profile
                            </th>
                            <th className="text-left py-3 px-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                                LinkedIn URL
                            </th>
                            <th className="text-left py-3 px-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                                Error Message
                            </th>
                            <th className="text-left py-3 px-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                                Failed At
                            </th>
                            <th className="text-center py-3 px-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                                Actions
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {profiles.length === 0 ? (
                            <tr>
                                <td colSpan={5} className="text-center py-8">
                                    <div className="flex flex-col items-center gap-2">
                                        <div className="h-12 w-12 rounded-full bg-emerald-500/10 flex items-center justify-center">
                                            <AlertCircle className="w-6 h-6 text-emerald-500" />
                                        </div>
                                        <p className="text-sm font-medium text-foreground">No failed profiles</p>
                                        <p className="text-xs text-muted-foreground">All profiles processed successfully</p>
                                    </div>
                                </td>
                            </tr>
                        ) : (
                            profiles.map((profile, index) => (
                                <motion.tr
                                    key={profile.id}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.4 + index * 0.05 }}
                                    className="border-b border-border/50 hover:bg-muted/30 transition-colors"
                                >
                                    <td className="py-3 px-4">
                                        <div className="flex items-center gap-2">
                                            <div className="h-8 w-8 rounded-full bg-destructive/10 flex items-center justify-center">
                                                <AlertCircle className="w-4 h-4 text-destructive" />
                                            </div>
                                            <div>
                                                <div className="font-medium text-sm text-foreground">
                                                    {profile.full_name || "Unknown"}
                                                </div>
                                                <div className="text-xs text-muted-foreground">
                                                    ID: {profile.id.slice(0, 8)}...
                                                </div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="py-3 px-4">
                                        {profile.linkedin_url ? (
                                            <a
                                                href={profile.linkedin_url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-sm text-primary hover:underline flex items-center gap-1 max-w-xs truncate"
                                            >
                                                {new URL(profile.linkedin_url).pathname}
                                                <ExternalLink className="w-3 h-3 flex-shrink-0" />
                                            </a>
                                        ) : (
                                            <span className="text-sm text-muted-foreground">N/A</span>
                                        )}
                                    </td>
                                    <td className="py-3 px-4">
                                        <div className="max-w-md">
                                            <p className="text-sm text-destructive line-clamp-2">
                                                {profile.error_message || "Unknown error"}
                                            </p>
                                        </div>
                                    </td>
                                    <td className="py-3 px-4 text-sm text-muted-foreground">
                                        {new Date(profile.created_at).toLocaleString()}
                                    </td>
                                    <td className="py-3 px-4 text-center">
                                        <Link href={`/profiles/${profile.id}`}>
                                            <button className="px-3 py-1.5 rounded-lg bg-primary/10 text-primary text-xs font-medium hover:bg-primary/20 transition-colors">
                                                View Details
                                            </button>
                                        </Link>
                                    </td>
                                </motion.tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
                <div className="flex items-center justify-between mt-6 pt-4 border-t border-border">
                    <div className="text-sm text-muted-foreground">
                        Page {currentPage + 1} of {totalPages}
                    </div>
                    <div className="flex items-center gap-2">
                        <button
                            onClick={() => onPageChange?.(currentPage - 1)}
                            disabled={currentPage === 0}
                            className="p-2 rounded-lg bg-muted/50 hover:bg-muted transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            <ChevronLeft className="w-4 h-4" />
                        </button>
                        <button
                            onClick={() => onPageChange?.(currentPage + 1)}
                            disabled={currentPage >= totalPages - 1}
                            className="p-2 rounded-lg bg-muted/50 hover:bg-muted transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            <ChevronRight className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            )}
        </motion.div>
    );
}
