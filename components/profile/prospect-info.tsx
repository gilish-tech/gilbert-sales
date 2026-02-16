'use client';

import { ProspectInfo } from "@/types/complete-profile";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, MapPin, Briefcase, GraduationCap } from "lucide-react";
import { motion } from "framer-motion";

interface ProspectInfoSectionProps {
    prospect: ProspectInfo;
}

export function ProspectInfoSection({ prospect }: ProspectInfoSectionProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative overflow-hidden rounded-3xl bg-card border border-border p-4 md:p-8 shadow-elevated"
        >
            <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 dark:bg-primary/20 blur-3xl rounded-full -translate-y-1/2 translate-x-1/2" />

            <div className="relative flex flex-col md:flex-row md:items-start md:justify-between gap-6">
                <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 text-center sm:text-left">
                    {/* Profile Photo */}
                    <div className="h-24 w-24 rounded-2xl bg-gradient-to-br from-primary to-accent p-[2px] shadow-primary shrink-0">
                        {prospect.profile_photo ? (
                            <img
                                src={prospect.profile_photo}
                                alt={prospect.full_name || "Profile"}
                                className="h-full w-full rounded-[14px] object-cover"
                            />
                        ) : (
                            <div className="h-full w-full rounded-[14px] bg-card flex items-center justify-center">
                                <span className="text-4xl font-bold text-gradient">
                                    {prospect.full_name?.charAt(0) || "?"}
                                </span>
                            </div>
                        )}
                    </div>

                    {/* Basic Info */}
                    <div className="space-y-2">
                        <h1 className="text-3xl font-bold text-foreground tracking-tight">
                            {prospect.full_name || "Unknown"}
                        </h1>

                        {prospect.headline && (
                            <p className="text-muted-foreground text-base max-w-2xl">
                                {prospect.headline}
                            </p>
                        )}

                        <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground pt-1">
                            {prospect.current_role?.title && prospect.current_role?.company && (
                                <div className="flex items-center gap-2">
                                    <Briefcase className="h-4 w-4" />
                                    <span className="text-foreground font-medium">{prospect.current_role.title}</span>
                                    <span className="opacity-50">at</span>
                                    <span className="text-primary">{prospect.current_role.company}</span>
                                </div>
                            )}

                            {prospect.location && (
                                <>
                                    <span className="h-1 w-1 rounded-full bg-border" />
                                    <div className="flex items-center gap-1.5">
                                        <MapPin className="h-4 w-4" />
                                        <span>{prospect.location}</span>
                                    </div>
                                </>
                            )}

                            {prospect.linkedin_url && (
                                <>
                                    <span className="h-1 w-1 rounded-full bg-border" />
                                    <a
                                        href={prospect.linkedin_url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-primary hover:text-accent transition-colors flex items-center gap-1.5 font-medium"
                                    >
                                        LinkedIn <ExternalLink className="h-3.5 w-3.5" />
                                    </a>
                                </>
                            )}
                        </div>

                        {/* Seniority and Department Badges */}
                        {(prospect.current_role?.seniority || prospect.current_role?.department) && (
                            <div className="flex flex-wrap gap-2 pt-2">
                                {prospect.current_role.seniority && (
                                    <Badge variant="outline" className="border-primary/30 text-primary bg-primary/5">
                                        {prospect.current_role.seniority.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}
                                    </Badge>
                                )}
                                {prospect.current_role.department && (
                                    <Badge variant="outline" className="border-border text-muted-foreground">
                                        {prospect.current_role.department}
                                    </Badge>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Additional Details */}
            {(prospect.about || prospect.experience_years || prospect.education_level || prospect.skills.length > 0 || prospect.industries.length > 0) && (
                <div className="relative mt-6 pt-6 border-t border-border space-y-4">
                    {prospect.about && (
                        <div>
                            <h3 className="text-sm font-semibold text-muted-foreground mb-2">About</h3>
                            <p className="text-foreground text-sm leading-relaxed line-clamp-3">
                                {prospect.about}
                            </p>
                        </div>
                    )}

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {prospect.experience_years !== null && (
                            <div className="p-3 bg-secondary rounded-lg border border-border">
                                <p className="text-xs text-muted-foreground uppercase">Experience</p>
                                <p className="text-foreground font-medium mt-1">{prospect.experience_years} years</p>
                            </div>
                        )}

                        {prospect.education_level && (
                            <div className="p-3 bg-secondary rounded-lg border border-border">
                                <p className="text-xs text-muted-foreground uppercase flex items-center gap-1">
                                    <GraduationCap className="h-3 w-3" />
                                    Education
                                </p>
                                <p className="text-foreground font-medium mt-1">{prospect.education_level}</p>
                            </div>
                        )}
                    </div>

                    {prospect.skills.length > 0 && (
                        <div>
                            <h3 className="text-sm font-semibold text-muted-foreground mb-2">Skills</h3>
                            <div className="flex flex-wrap gap-2">
                                {prospect.skills.slice(0, 10).map((skill, i) => (
                                    <Badge key={i} variant="outline" className="border-border text-muted-foreground">
                                        {skill}
                                    </Badge>
                                ))}
                                {prospect.skills.length > 10 && (
                                    <Badge variant="outline" className="border-border text-muted-foreground">
                                        +{prospect.skills.length - 10} more
                                    </Badge>
                                )}
                            </div>
                        </div>
                    )}

                    {prospect.industries.length > 0 && (
                        <div>
                            <h3 className="text-sm font-semibold text-muted-foreground mb-2">Industries</h3>
                            <div className="flex flex-wrap gap-2">
                                {prospect.industries.map((industry, i) => (
                                    <Badge key={i} className="bg-primary/10 dark:bg-primary/20 text-primary border-primary/30">
                                        {industry}
                                    </Badge>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            )}
        </motion.div>
    );
}
