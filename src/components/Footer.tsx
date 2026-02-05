import Link from 'next/link';

import { Locale } from '@/i18n-config';
import LanguageSwitcher from './LanguageSwitcher';

export default function Footer({
    lang,
    dictionary,
}: {
    lang: Locale;
    dictionary: any;
}) {
    return (
        <footer className="bg-white border-t border-border mt-auto">
            <div className="container mx-auto px-4 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {/* Brand */}
                    <div className="col-span-1 md:col-span-2">
                        <Link href={`/${lang}`} className="inline-block mb-4">
                            <span className="font-serif font-bold text-2xl text-primary">
                                Puddlefoot
                            </span>
                        </Link>
                        <p className="text-text-secondary max-w-sm mb-6">
                            {dictionary.common.footer.brand_description}
                        </p>
                        <div className="flex gap-4">
                            {/* Social placeholders */}
                            <div className="w-8 h-8 bg-muted rounded-full"></div>
                            <div className="w-8 h-8 bg-muted rounded-full"></div>
                            <div className="w-8 h-8 bg-muted rounded-full"></div>
                        </div>
                    </div>

                    {/* Links */}
                    <div>
                        <h4 className="font-bold text-text mb-4">{dictionary.common.footer.company}</h4>
                        <ul className="space-y-2 text-sm text-text-secondary">
                            <li><Link href={`/${lang}/about`} className="hover:text-primary">{dictionary.nav.about}</Link></li>
                            <li><Link href={`/${lang}/support`} className="hover:text-primary">{dictionary.nav.support}</Link></li>
                            <li><Link href={`/${lang}/contact`} className="hover:text-primary">{dictionary.nav.contact}</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold text-text mb-4">{dictionary.common.footer.legal}</h4>
                        <ul className="space-y-2 text-sm text-text-secondary">
                            <li><Link href={`/${lang}/privacy`} className="hover:text-primary">{dictionary.common.footer.privacy}</Link></li>
                            <li><Link href={`/${lang}/terms`} className="hover:text-primary">{dictionary.common.footer.terms}</Link></li>
                            <li><Link href={`/${lang}/ai-features-terms`} className="hover:text-primary">{dictionary.common.footer.aiTerms}</Link></li>
                            <li><Link href={`/${lang}/accessibility`} className="hover:text-primary">{dictionary.common.footer.accessibility}</Link></li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-border mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-sm text-text-secondary">
                        {dictionary.common.copyright.replace('{year}', new Date().getFullYear().toString())}
                    </p>
                    <LanguageSwitcher />
                </div>
            </div>
        </footer >
    );
}
