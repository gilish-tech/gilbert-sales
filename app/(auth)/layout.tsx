import { getSession } from "@/actions/auth";
import { redirect } from "next/navigation";

export default async function AuthLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    // Check if user is already authenticated
    const session = await getSession();

    if (session.isAuthenticated) {
        // Redirect to dashboard if already logged in
        redirect('/');
    }

    return (
        <div className="flex min-h-screen items-center justify-center bg-zinc-50 dark:bg-black p-4">
            <div className="w-full max-w-md space-y-8">
                {children}
            </div>
        </div>
    );
}
