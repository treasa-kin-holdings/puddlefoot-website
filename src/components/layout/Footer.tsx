import Link from "next/link";
import Image from "next/image";

export function Footer() {
    return (
        <footer className="bg-muted border-t py-12">
            <div className="container grid grid-cols-1 md:grid-cols-4 gap-8">
                <div>
                    <Link href="/" className="inline-block mb-4">
                        <Image src="/Puddlefoot.png" alt="Puddlefoot" width={120} height={40} className="object-contain" />
                    </Link>
                    <p className="text-sm text-muted-foreground">
                        British-cozy support for your digital life. Trustworthy, warm, and professional.
                    </p>
                </div>
                <div>
                    <h4 className="font-bold mb-4">Product</h4>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                        <li><Link href="/how-it-works">How It Works</Link></li>
                        <li><Link href="/features">Features</Link></li>
                        <li><Link href="/pricing">Pricing</Link></li>
                    </ul>
                </div>
                <div>
                    <h4 className="font-bold mb-4">Company</h4>
                    <ul className="space-y-2 text-sm text-gray-600">
                        <li><Link href="/about">About Us</Link></li>
                        <li><Link href="/contact">Contact</Link></li>
                        <li><Link href="/legal/privacy">Privacy Policy</Link></li>
                        <li><Link href="/legal/terms">Terms of Service</Link></li>
                    </ul>
                </div>
                <div>
                    <h4 className="font-bold mb-4">Support</h4>
                    <ul className="space-y-2 text-sm text-gray-600">
                        <li><Link href="/support">Help Center</Link></li>
                        <li><Link href="/support/status">System Status</Link></li>
                    </ul>
                </div>
            </div>
            <div className="container mt-8 pt-8 border-t text-center text-sm text-muted-foreground">
                &copy; {new Date().getFullYear()} Treasa Kin Holdings Inc. All rights reserved.
            </div>
        </footer>
    );
}
