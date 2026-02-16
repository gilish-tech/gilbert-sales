import { getCompleteProfile } from "@/actions/profiles";
import { CompleteProfileView } from "@/components/profile/complete-profile-view";
import { Suspense } from "react";
import { notFound } from "next/navigation";

interface PageProps {
    params: { id: string }; // Next.js 16 requires awaiting params if accessing dynamically, but simple props work too usually.
    // Actually in Next 15+ params is a Promise. I need to await it or type it as Promise.
}

export default async function ProfileDetailPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const profile = await getCompleteProfile(id);

    if (!profile || profile.error) {
        if (profile?.error === "Unauthorized") {
            return (
                <div className="flex items-center justify-center min-h-screen">
                    <div className="text-center space-y-4">
                        <h2 className="text-2xl font-bold text-white">Authentication Required</h2>
                        <p className="text-zinc-400">Please log in to view this profile.</p>
                    </div>
                </div>
            );
        }

        // Debug mode: Show the actual error
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="max-w-md p-6 bg-red-900/20 border border-red-500/50 rounded-lg text-center space-y-4">
                    <h2 className="text-xl font-bold text-red-400">Error Loading Profile</h2>
                    <p className="text-zinc-300 font-mono text-sm">{profile?.error || "Profile not found"}</p>
                    <p className="text-zinc-500 text-xs">If this is your profile, please try logging out and back in.</p>
                </div>
            </div>
        );
        // notFound();
    }

    return (
        <Suspense fallback={
            <div className="flex items-center justify-center min-h-screen">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-500 mx-auto"></div>
                    <p className="text-zinc-400 mt-4">Loading profile...</p>
                </div>
            </div>
        }>
            <CompleteProfileView profileId={id} initialData={profile} />
        </Suspense>
    );
}
