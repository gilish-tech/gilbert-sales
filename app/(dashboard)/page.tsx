import { NewProfileDialog } from "@/components/dashboard/new-profile-dialog";
import { ProfileList } from "@/components/dashboard/profile-list";
import { Suspense } from "react";

import { getUser } from "@/actions/auth";

export default async function DashboardPage() {
    const user = await getUser();

    return (
        <div className="space-y-8 max-w-7xl mx-auto">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-8 rounded-3xl bg-card border border-border relative overflow-hidden shadow-elevated">
                {/* Abstract Background Shapes */}
                <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 dark:bg-primary/20 blur-3xl rounded-full -translate-y-1/2 translate-x-1/2" />
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/10 dark:bg-accent/20 blur-3xl rounded-full translate-y-1/2 -translate-x-1/2" />

                <div className="relative">
                    <h1 className="text-3xl font-bold tracking-tight text-foreground mb-2">
                        Welcome, {user?.username || 'Back'}
                    </h1>
                    <p className="text-sm text-muted-foreground max-w-md">
                        Manage your profiles and view sales insights. Your AI analyst is ready to work.
                    </p>
                </div>
                <div className="relative">
                    <NewProfileDialog />
                </div>
            </div>

            <div className="px-2">
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-semibold text-foreground">Recent Profiles</h2>
                    {/* Filter/Sort buttons could go here */}
                </div>
                <Suspense fallback={<div className="text-muted-foreground">Loading profiles...</div>}>
                    <ProfileList />
                </Suspense>
            </div>
        </div>
    );
}
