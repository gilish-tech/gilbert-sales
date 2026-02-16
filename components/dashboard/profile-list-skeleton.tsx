import { Skeleton } from "@/components/ui/skeleton";

export function ProfileListSkeleton() {
    return (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="h-full rounded-2xl bg-card border border-border p-5">
                    <div className="flex justify-between items-start mb-4">
                        {/* Avatar Skeleton */}
                        <Skeleton className="h-12 w-12 rounded-xl" />

                        {/* Badges Skeleton */}
                        <div className="flex flex-col items-end gap-2">
                            <Skeleton className="h-5 w-16 rounded-full" />
                            <Skeleton className="h-4 w-12 rounded-full" />
                        </div>
                    </div>

                    {/* Content Skeleton */}
                    <div className="space-y-3">
                        <Skeleton className="h-6 w-3/4" />
                        <Skeleton className="h-4 w-1/2" />
                        <Skeleton className="h-3 w-1/3" />
                    </div>
                </div>
            ))}
        </div>
    );
}
