import Link from 'next/link';
import { Locale } from '@/i18n-config';
import LanguageSwitcher from './LanguageSwitcher';

export default function Navbar({
    lang,
    dictionary,
}: {
    lang: Locale;
    dictionary: any;
}) {
    return (
        <nav className="sticky top-0 z-50 w-full bg-background/80 backdrop-blur-md border-b border-border">
            <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                {/* Logo */}
                <Link href={`/${lang}`} className="flex items-center text-xl font-bold font-serif text-primary hover:opacity-80 transition-opacity">
                    {dictionary.nav.home}
                </Link>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-6">
                    <Link href={`/${lang}/about`} className="text-text hover:text-primary transition-colors">
                        {dictionary.nav.about}
                    </Link>
                    <Link href={`/${lang}/pricing`} className="text-text hover:text-primary transition-colors">
                        {dictionary.nav.pricing}
                    </Link>
                    <Link href={`/${lang}/support`} className="text-text hover:text-primary transition-colors">
                        {dictionary.nav.support}
                    </Link>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-4">
                    <LanguageSwitcher />
                    <Link
                        href="https://apps.apple.com"
                        target="_blank"
                        className="hidden sm:block bg-primary text-primary-foreground px-4 py-2 rounded-full font-medium hover:bg-primary/90 transition-colors shadow-sm"
                    >
                        {dictionary.common.get_app}
                    </Link>
                </div>
            </div>
        </nav>
    );
}
