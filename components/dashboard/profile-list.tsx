import { getProfiles } from "@/actions/profiles";
import { ProfileCard } from "@/components/dashboard/profile-card";
import { Profile } from "@/types";
import { AlertCircle } from "lucide-react";

export async function ProfileList() {
    const profiles = await getProfiles();

    if (!profiles || ('error' in (profiles as any)) || (profiles as any[]).length === 0) {
        if (profiles && 'error' in (profiles as any)) {
            return (
                <div className="flex flex-col items-center justify-center p-12 text-center rounded-2xl border border-red-500/20 bg-red-500/5 text-red-500">
                    <AlertCircle className="w-10 h-10 mb-4 opacity-50" />
                    <h3 className="text-lg font-semibold">Error Loading Profiles</h3>
                    <p className="text-sm opacity-80 mt-2">{(profiles as any).error}</p>
                </div>
            )
        }

        return (
            <div className="flex flex-col items-center justify-center p-16 text-center border border-dashed border-zinc-800 rounded-3xl bg-zinc-900/20">
                <div className="h-16 w-16 bg-zinc-900 rounded-2xl flex items-center justify-center mb-6 shadow-xl border border-white/5">
                    <div className="w-8 h-8 rounded-full border-2 border-zinc-700" />
                </div>
                <h3 className="text-xl font-bold text-white">No profiles yet</h3>
                <p className="text-zinc-500 max-w-sm mt-3 leading-relaxed">
                    Start by adding a LinkedIn profile URL to analyze personality and generate sales pitches.
                </p>
            </div>
        );
    }

    return (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {(profiles as Profile[]).map((profile, idx) => (
                <ProfileCard key={profile.profile_id} profile={profile} index={idx} />
            ))}
        </div>
    );
}
