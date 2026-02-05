import Link from "next/link";
import { Button } from "@/components/ui/button";

export function Navbar() {
    return (
        <nav className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
            <div className="container flex h-16 items-center justify-between">
                <div className="flex items-center gap-8">
                    <Link href="/" className="flex items-center gap-2 font-serif text-xl font-bold text-primary hover:opacity-80 transition-opacity">
                        Home
                    </Link>
                    <div className="hidden md:flex gap-6 text-sm font-medium">
                        <Link href="/how-it-works" className="hover:text-primary transition-colors">
                            How It Works
                        </Link>
                        <Link href="/features" className="hover:text-primary transition-colors">
                            Features
                        </Link>
                        <Link href="/pricing" className="hover:text-primary transition-colors">
                            Pricing
                        </Link>
                        <Link href="/about" className="hover:text-primary transition-colors">
                            About
                        </Link>
                    </div>
                </div>
                <div className="flex items-center gap-4">
                    <Link href="/support" className="text-sm font-medium hover:text-primary transition-colors">
                        Support Hub
                    </Link>
                    <Link href="/contact">
                        <Button variant="outline" size="sm">
                            Contact Us
                        </Button>
                    </Link>
                    <Link href="/admin/login">
                        <Button size="sm">Admin Login</Button>
                    </Link>
                </div>
            </div>
        </nav>
    );
}
