import { Sidebar } from "@/components/layout/sidebar";
import { Navbar } from "@/components/layout/navbar";
import { TokenRefreshProvider } from "@/components/auth/token-refresh-provider";
import { getSession } from "@/actions/auth";
import { redirect } from "next/navigation";

export default async function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    // Check if user is authenticated
    const session = await getSession();

    if (!session.isAuthenticated) {
        // Redirect to login if not authenticated
        redirect('/login');
    }

    return (
        <TokenRefreshProvider>
            <div className="flex min-h-screen bg-background text-foreground">
                <Sidebar />
                <div className="relative flex flex-1 flex-col md:pl-72 transition-all duration-300">
                    <Navbar />
                    <main className="flex-1 p-4 md:p-8 overflow-y-auto">
                        {children}
                    </main>
                </div>
            </div>
        </TokenRefreshProvider>
    );
}

