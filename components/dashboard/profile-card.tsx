'use client';

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Profile, ProfileStatus } from "@/types";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { User, Building2, Trash2 } from "lucide-react";
import { deleteProfile } from "@/actions/profiles";
import { useState } from "react";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

function StatusBadge({ status }: { status: ProfileStatus }) {
    const styles = {
        [ProfileStatus.COMPLETED]: "bg-emerald-500/10 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border-emerald-500/30",
        [ProfileStatus.PROCESSING]: "bg-primary/10 dark:bg-primary/20 text-primary dark:text-primary animate-pulse border-primary/30",
        [ProfileStatus.PENDING]: "bg-muted text-muted-foreground border-border",
        [ProfileStatus.FAILED]: "bg-destructive/10 dark:bg-destructive/20 text-destructive dark:text-destructive border-destructive/30",
    };

    return (
        <span className={`px-2.5 py-1 rounded-full text-[10px] uppercase tracking-wider font-semibold border ${styles[status]}`}>
            {status}
        </span>
    );
}

export function ProfileCard({ profile, index }: { profile: Profile; index?: number }) {
    const [isDeleting, setIsDeleting] = useState(false);

    const handleDelete = async () => {
        setIsDeleting(true);
        const res = await deleteProfile(profile.profile_id);
        if (res.error) {
            alert(res.error);
            setIsDeleting(false);
        }
        // If success, router.refresh() in component or revalidatePath in action will handle it.
        // We keep isDeleting true to prevent double clicks until component unmounts.
    };

    const norm = profile.normalized_profile;
    const isCompanyOnly = !norm || norm.full_name === undefined || norm.full_name === null;

    // For company-only profiles, get company name from normalized_data or raw_data URL
    let companyName = isCompanyOnly && profile.normalized_data?.company_name
        ? profile.normalized_data.company_name
        : null;

    // Polling for status updates if processing or pending
    const router = useRouter();
    useEffect(() => {
        let interval: NodeJS.Timeout;
        if (profile.status === 'processing' || profile.status === 'pending') {
            interval = setInterval(() => {
                router.refresh();
            }, 3000);
        }
        return () => clearInterval(interval);
    }, [profile.status, router]);

    // Fallback: extract from raw_data URL if available
    if (isCompanyOnly && !companyName && (profile.raw_data?.company_url || profile.raw_data?.website)) {
        try {
            const urlStr = profile.raw_data.company_url || profile.raw_data.website;
            const url = new URL(urlStr);
            const domain = url.hostname.replace('www.', '');
            companyName = domain.split('.')[0];
            companyName = companyName.charAt(0).toUpperCase() + companyName.slice(1);
        } catch (e) {
            // ignore invalid urls
        }
    }

    const name = isCompanyOnly
        ? (companyName || "Company Profile")
        : (norm?.full_name || "Unknown Profile");

    const title = isCompanyOnly
        ? "Sales Intelligence"
        : (norm?.current_title || "No Title");

    const company = isCompanyOnly
        ? (companyName ? "Company Analysis" : "No Company")
        : (norm?.current_company || "No Company");

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index ? index * 0.05 : 0 }}
        >
            <Link href={`/profiles/${profile.profile_id}`}>
                <div className="group relative h-full rounded-2xl bg-card border border-border backdrop-blur-sm p-5 hover:border-primary/50 hover:shadow-primary transition-all duration-300 hover-lift">
                    <div className="flex justify-between items-start mb-4">
                        <div className={`h-12 w-12 rounded-xl ${isCompanyOnly
                            ? "bg-gradient-to-br from-emerald-500 to-teal-600"
                            : "bg-gradient-to-br from-primary to-accent"
                            } p-[2px]`}>
                            <div className="h-full w-full rounded-[10px] bg-card flex items-center justify-center overflow-hidden">
                                {isCompanyOnly ? (
                                    <Building2 className="w-6 h-6 text-emerald-500" />
                                ) : norm?.profile_photo ? (
                                    <img
                                        src={norm.profile_photo}
                                        alt={name}
                                        className="w-full h-full object-cover"
                                    />
                                ) : (
                                    <span className="text-gradient font-bold text-lg">
                                        {name.charAt(0)}
                                    </span>
                                )}
                            </div>
                        </div>
                        <div className="flex flex-col items-end gap-1.5">
                            <StatusBadge status={profile.status} />
                            <Badge className={`text-[9px] px-2 py-0.5 ${isCompanyOnly
                                ? "bg-emerald-500/10 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-300 border-emerald-500/30"
                                : "bg-primary/10 dark:bg-primary/20 text-primary dark:text-primary border-primary/30"
                                }`}>
                                {isCompanyOnly ? (
                                    <>
                                        <Building2 className="w-2.5 h-2.5 mr-1" />
                                        Company
                                    </>
                                ) : (
                                    <>
                                        <User className="w-2.5 h-2.5 mr-1" />
                                        Person
                                    </>
                                )}
                            </Badge>
                        </div>
                    </div>

                    <h3 className="font-bold text-lg text-foreground group-hover:text-primary transition-colors mb-1">{name}</h3>
                    <p className="text-sm font-medium text-muted-foreground line-clamp-1 mb-0.5">{title}</p>
                    <p className="text-xs text-muted-foreground/70 line-clamp-1">{company}</p>

                    <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-transparent group-hover:ring-primary/20 transition-all duration-300 pointer-events-none" />

                    {/* Delete Button with Dialog */}
                    <div
                        className="absolute bottom-4 right-4 z-20"
                        onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                        }}
                    >
                        <AlertDialog>
                            <AlertDialogTrigger asChild>
                                <button
                                    onClick={(e) => {
                                        // e.preventDefault/propagation handled by parent div
                                    }}
                                    disabled={isDeleting}
                                    className="p-2 rounded-full bg-red-500/10 text-red-500 opacity-0 group-hover:opacity-100 transition-all hover:bg-red-500/20 hover:scale-110 disabled:opacity-50 disabled:cursor-not-allowed"
                                    title="Delete Profile"
                                >
                                    {isDeleting ? (
                                        <div className="w-4 h-4 border-2 border-red-500 border-t-transparent rounded-full animate-spin" />
                                    ) : (
                                        <Trash2 className="w-4 h-4" />
                                    )}
                                </button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                                <AlertDialogHeader>
                                    <AlertDialogTitle>Delete Profile?</AlertDialogTitle>
                                    <AlertDialogDescription>
                                        This action cannot be undone. This will permanently delete the profile for <span className="font-semibold text-foreground">{name}</span> and remove all associated data.
                                    </AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                                    <AlertDialogAction
                                        onClick={handleDelete}
                                        className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                                    >
                                        Delete
                                    </AlertDialogAction>
                                </AlertDialogFooter>
                            </AlertDialogContent>
                        </AlertDialog>
                    </div>
                </div>
            </Link>
        </motion.div>
    );
}
