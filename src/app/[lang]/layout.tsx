import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "../globals.css";
import { i18n, Locale } from "../../i18n-config";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getDictionary } from "@/lib/dictionary";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-serif" });

export const metadata: Metadata = {
    title: "Puddlefoot - Friendly Gardening Companion",
    description: "Your friendly penguin gardening companion for plants and joy.",
};

export async function generateStaticParams() {
    return i18n.locales.map((locale) => ({ lang: locale }));
}

export default async function RootLayout({
    children,
    params,
}: Readonly<{
    children: React.ReactNode;
    params: { lang: Locale };
}>) {
    const dictionary = await getDictionary(params.lang);

    return (
        <html lang={params.lang} className={`${inter.variable} ${playfair.variable}`}>
            <body className="font-sans antialiased text-text bg-background flex flex-col min-h-screen">
                <Navbar lang={params.lang} dictionary={dictionary} />
                <main className="flex-grow">
                    {children}
                </main>
                <Footer lang={params.lang} dictionary={dictionary} />
            </body>
        </html>
    );
}
