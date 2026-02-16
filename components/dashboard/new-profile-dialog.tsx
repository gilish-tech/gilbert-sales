'use client';

import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ingestProfile } from "@/actions/profiles";
import { useTransition } from "react";
import { Plus, X, Linkedin, Building2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function NewProfileDialog() {
    const [open, setOpen] = useState(false);
    const [isPending, startTransition] = useTransition();
    const [linkedinUrl, setLinkedinUrl] = useState("");
    const [errors, setErrors] = useState<{ linkedin?: string }>({});

    const isValid = useMemo(() => {
        if (!linkedinUrl) return true; // Empty is valid if company url is used (checked server side or we can add strict check here if req)
        // Strict check: valid linkedin url
        return linkedinUrl.includes("linkedin.com/in/");
    }, [linkedinUrl]);

    async function clientAction(formData: FormData) {
        const li = formData.get("linkedin_url") as string;

        // Custom validation before submit
        if (li && !li.includes("linkedin.com/in/")) {
            setErrors({ linkedin: "Please enter a valid LinkedIn Profile URL" });
            return;
        }

        const res = await ingestProfile(formData);
        if (!res?.error) {
            setOpen(false);
            setLinkedinUrl("");
        } else {
            alert(res.error);
        }
    }

    const handleSubmit = (formData: FormData) => {
        startTransition(() => clientAction(formData));
    }

    return (
        <>
            <Button onClick={() => setOpen(true)} className="shadow-lg shadow-indigo-500/20" variant="premium">
                <Plus className="mr-2 h-4 w-4" /> New Profile
            </Button>

            <AnimatePresence>
                {open && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                        {/* Backdrop */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
                            onClick={() => setOpen(false)}
                        />

                        {/* Modal */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 10 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 10 }}
                            className="relative w-full max-w-lg bg-card border border-border/50 rounded-2xl shadow-elevated overflow-hidden"
                        >
                            {/* Header Background */}
                            <div className="absolute top-0 inset-x-0 h-32 bg-gradient-to-br from-primary/5 via-accent/5 to-primary/5 opacity-100" />

                            <div className="relative p-6 space-y-6">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <h2 className="text-xl font-bold text-foreground tracking-tight">Ingest New Profile</h2>
                                        <p className="text-sm text-muted-foreground mt-1">Analyze a LinkedIn profile or Company website.</p>
                                    </div>
                                    <Button variant="ghost" size="icon" onClick={() => setOpen(false)} className="text-muted-foreground hover:text-foreground hover:bg-muted">
                                        <X className="h-5 w-5" />
                                    </Button>
                                </div>

                                <form action={handleSubmit} className="space-y-5">
                                    <div className="space-y-4">
                                        <div className="space-y-2">
                                            <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">LinkedIn URL</label>
                                            <div className="relative">
                                                <Linkedin className={`absolute left-3 top-2.5 h-5 w-5 ${errors.linkedin ? 'text-destructive' : 'text-muted-foreground'}`} />
                                                <Input
                                                    name="linkedin_url"
                                                    value={linkedinUrl}
                                                    onChange={(e) => {
                                                        setLinkedinUrl(e.target.value);
                                                        if (errors.linkedin) setErrors(prev => ({ ...prev, linkedin: '' }));
                                                    }}
                                                    className={`pl-10 bg-muted/50 focus:bg-background ${errors.linkedin ? 'border-destructive focus-visible:ring-destructive' : 'border-input'}`}
                                                    placeholder="https://linkedin.com/in/username"
                                                />
                                            </div>
                                            {errors.linkedin && <p className="text-xs text-destructive mt-1">{errors.linkedin}</p>}
                                        </div>

                                        <div className="relative flex items-center gap-4 py-2">
                                            <div className="flex-1 h-px bg-border" />
                                            <span className="text-xs text-muted-foreground font-medium">AND / OR</span>
                                            <div className="flex-1 h-px bg-border" />
                                        </div>

                                        <div className="space-y-2">
                                            <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Company URL</label>
                                            <div className="relative">
                                                <Building2 className="absolute left-3 top-2.5 h-5 w-5 text-muted-foreground" />
                                                <Input name="company_url" className="pl-10 bg-muted/50 border-input focus:bg-background" placeholder="https://company.com" />
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex justify-end gap-3 pt-4 border-t border-border">
                                        <Button type="button" variant="ghost" onClick={() => setOpen(false)}>Cancel</Button>
                                        <Button type="submit" variant="premium" isLoading={isPending} disabled={isPending || !isValid}>Start Analysis</Button>
                                    </div>
                                </form>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </>
    );
}
