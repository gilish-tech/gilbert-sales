'use client';

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { useAppStore } from "@/lib/store";
import { LayoutDashboard, Users, UserCog, LogOut, X, Sparkles, Box } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ModeToggle } from "@/components/ui/mode-toggle";
import { motion } from "framer-motion";
import { logout } from "@/actions/auth";
import { useTransition, useEffect, useState } from "react";

const navItems = [
    { name: "Dashboard", href: "/", icon: LayoutDashboard },
    { name: "Profiles", href: "/profiles", icon: Users },
    { name: "Admin", href: "/admin", icon: UserCog, adminOnly: true },
];

export function Sidebar() {
    const pathname = usePathname();
    const { isSidebarOpen, closeSidebar } = useAppStore();
    const [isPending, startTransition] = useTransition();
    const [isAdmin, setIsAdmin] = useState(false);
    const [isLoadingAdmin, setIsLoadingAdmin] = useState(true);

    useEffect(() => {
        // Fetch user admin status
        fetch('/api/user/me')
            .then(res => res.json())
            .then(data => {
                setIsAdmin(data.isAdmin || false);
                setIsLoadingAdmin(false);
            })
            .catch(() => {
                setIsAdmin(false);
                setIsLoadingAdmin(false);
            });
    }, []);

    const handleLogout = () => {
        startTransition(async () => {
            await logout();
        });
    };

    // Filter nav items based on admin status
    const visibleNavItems = navItems.filter(item => {
        if (item.adminOnly && !isAdmin) {
            return false;
        }
        return true;
    });

    return (
        <>
            {/* Mobile Overlay */}
            {isSidebarOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:hidden"
                    onClick={closeSidebar}
                />
            )}

            {/* Sidebar */}
            <aside
                className={cn(
                    "fixed top-0 left-0 z-50 h-screen w-72 transition-transform duration-300",
                    !isSidebarOpen && "-translate-x-full md:translate-x-0"
                )}
            >
                <div className="h-full bg-card/95 dark:bg-card/90 backdrop-blur-2xl border-r border-border flex flex-col shadow-elevated">
                    {/* Header */}
                    <div className="flex h-20 items-center justify-between px-6 border-b border-border">
                        <Link href="/" className="flex items-center gap-3 font-bold text-2xl tracking-tight group">
                            <div className="p-2 bg-gradient-to-br from-primary to-accent rounded-xl shadow-primary group-hover:shadow-lg transition-all duration-300 group-hover:scale-110">
                                <Box className="w-5 h-5 text-primary-foreground" />
                            </div>
                            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                                LinkedLin
                            </span>
                        </Link>
                        <Button variant="ghost" size="icon" className="md:hidden hover:bg-primary/10" onClick={closeSidebar}>
                            <X className="h-5 w-5" />
                        </Button>
                    </div>

                    {/* Navigation */}
                    <nav className="flex-1 space-y-1 p-4">
                        {!isLoadingAdmin && visibleNavItems.map((item) => {
                            const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));
                            return (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    onClick={() => { if (window.innerWidth < 768) closeSidebar() }}
                                    className="block relative group"
                                >
                                    {isActive && (
                                        <motion.div
                                            layoutId="activeNav"
                                            className="absolute inset-0 bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20 rounded-xl shadow-primary"
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            exit={{ opacity: 0 }}
                                        />
                                    )}
                                    <span
                                        className={cn(
                                            "relative flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200",
                                            isActive
                                                ? "text-primary"
                                                : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
                                        )}
                                    >
                                        <item.icon className={cn(
                                            "h-5 w-5 transition-all duration-200",
                                            isActive ? "text-primary" : "text-muted-foreground group-hover:text-foreground"
                                        )} />
                                        {item.name}
                                    </span>
                                </Link>
                            );
                        })}
                    </nav>

                    {/* Footer */}
                    <div className="p-4 space-y-3 border-t border-border">
                        {/* Pro Plan Card */}
                        <div className="relative overflow-hidden rounded-2xl p-4 border border-primary/20 bg-gradient-to-br from-primary/5 via-accent/5 to-primary/5 hover-lift">
                            <div className="absolute inset-0 bg-gradient-mesh opacity-50" />
                            <div className="relative">
                                <div className="flex items-center gap-2 mb-2 text-primary text-sm font-semibold">
                                    <Sparkles className="w-4 h-4" />
                                    Pro Plan
                                </div>
                                <p className="text-xs text-muted-foreground mb-3">
                                    Get advanced company intel and AI pitches.
                                </p>
                                <Button
                                    size="sm"
                                    className="w-full btn-premium text-primary-foreground shadow-primary border-0"
                                >
                                    Upgrade Now
                                </Button>
                            </div>
                        </div>

                        {/* Theme Toggle & Logout */}
                        <div className="flex items-center gap-2">
                            <ModeToggle />
                            <button
                                onClick={handleLogout}
                                disabled={isPending}
                                className={cn(
                                    "flex-1 flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition-all duration-200",
                                    isPending
                                        ? "text-muted-foreground cursor-not-allowed bg-muted/50"
                                        : "text-destructive hover:text-destructive-foreground hover:bg-destructive/90 hover:shadow-lg"
                                )}
                            >
                                <LogOut className="h-4 w-4" />
                                {isPending ? "Signing out..." : "Sign Out"}
                            </button>
                        </div>
                    </div>
                </div>
            </aside>
        </>
    );
}
