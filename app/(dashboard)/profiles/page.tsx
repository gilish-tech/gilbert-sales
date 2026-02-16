import { ProfileList } from "@/components/dashboard/profile-list";
import { NewProfileDialog } from "@/components/dashboard/new-profile-dialog";
import { ProfileListSkeleton } from "@/components/dashboard/profile-list-skeleton";
import { Suspense } from "react";

export default function ProfilesPage() {
    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Profiles</h1>
                    <p className="text-sm text-zinc-500">All ingested profiles.</p>
                </div>
                <NewProfileDialog />
            </div>

            <Suspense fallback={<ProfileListSkeleton />}>
                <ProfileList />
            </Suspense>
        </div>
    );
}
