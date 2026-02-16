'use client';

import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAppStore } from "@/lib/store";
import { ModeToggle } from "@/components/ui/mode-toggle";

export function Navbar() {
    const { toggleSidebar } = useAppStore();

    return (
        <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b bg-card/95 backdrop-blur-lg px-6 shadow-sm">
            <Button variant="ghost" size="icon" onClick={toggleSidebar} className="hover:bg-primary/10 md:hidden">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle Menu</span>
            </Button>
            <span className="font-bold text-xl bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">LinkedLin</span>
            <div className="ml-auto">
                <ModeToggle />
            </div>
        </header>
    );
}
