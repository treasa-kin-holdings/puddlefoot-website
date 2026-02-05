"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { LayoutDashboard, Ticket, Book, Settings, LogOut } from "lucide-react";
import { signOut } from "firebase/auth";
import { auth } from "@/lib/firebase";

export default function AdminSidebar({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const isLoginPage = pathname === "/admin/login";

    if (isLoginPage) {
        return <main className="flex-1 flex items-center justify-center p-4">{children}</main>;
    }

    return (
        <>
            <aside className="w-64 bg-card border-r hidden md:flex flex-col">
                <div className="p-6 border-b">
                    <h2 className="font-serif text-xl font-bold text-primary">PF Admin</h2>
                </div>
                <nav className="flex-1 p-4 space-y-2">
                    <Link href="/admin">
                        <Button variant="ghost" className="w-full justify-start"><LayoutDashboard className="mr-2 h-4 w-4" /> Dashboard</Button>
                    </Link>
                    <Link href="/admin/tickets">
                        <Button variant="ghost" className="w-full justify-start"><Ticket className="mr-2 h-4 w-4" /> Tickets</Button>
                    </Link>
                    <Link href="/admin/kb">
                        <Button variant="ghost" className="w-full justify-start"><Book className="mr-2 h-4 w-4" /> Knowledge Base</Button>
                    </Link>
                    <Link href="/admin/settings">
                        <Button variant="ghost" className="w-full justify-start"><Settings className="mr-2 h-4 w-4" /> Settings</Button>
                    </Link>
                </nav>
                <div className="p-4 border-t">
                    <Button variant="outline" className="w-full" onClick={() => signOut(auth)}>
                        <LogOut className="mr-2 h-4 w-4" /> Sign Out
                    </Button>
                </div>
            </aside>
            <main className="flex-1 p-8 overflow-y-auto">
                {children}
            </main>
        </>
    );
}
