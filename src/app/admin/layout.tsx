import AdminAuthGuard from "@/components/admin/AdminAuthGuard";
import AdminSidebar from "@/components/admin/AdminSidebar";
import { Inter } from "next/font/google"; // Assuming Inter is available as in other files
import "../globals.css"; // Ensure globals are loaded

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

export const metadata = {
    title: "Puddlefoot Admin",
    description: "Admin Portal",
};

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en">
            <body className={`font-sans antialiased bg-background ${inter.variable}`}>
                <AdminAuthGuard>
                    <div className="flex min-h-screen bg-muted/30">
                        <AdminSidebar>
                            {children}
                        </AdminSidebar>
                    </div>
                </AdminAuthGuard>
            </body>
        </html>
    );
}
