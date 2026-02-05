import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { i18n } from './i18n-config';

// Simple locale matcher without external dependencies
function getLocale(request: NextRequest): string {
    const acceptLanguage = request.headers.get('accept-language');
    if (!acceptLanguage) return i18n.defaultLocale;

    // Simple parser: "en-US,en;q=0.9,fr;q=0.8" -> ["en-US", "en", "fr"]
    const preferredLocales = acceptLanguage
        .split(',')
        .map((lang: string) => {
            const [locale, q] = lang.split(';');
            return { locale: locale.trim(), q: q ? parseFloat(q.split('=')[1]) : 1.0 };
        })
        .sort((a: { q: number }, b: { q: number }) => b.q - a.q)
        .map((item: { locale: string }) => item.locale);

    // Check for matches
    for (const lang of preferredLocales) {
        const baseLang = lang.split('-')[0]; // "en-US" -> "en"
        if (i18n.locales.includes(baseLang as "en" | "fr" | "es")) {
            return baseLang;
        }
    }

    return i18n.defaultLocale;
}

export function middleware(request: NextRequest) {
    const pathname = request.nextUrl.pathname;

    // Check if there is any supported locale in the pathname
    const pathnameIsMissingLocale = i18n.locales.every(
        (locale) => !pathname.startsWith(`/${locale}/`) && pathname !== `/${locale}`
    );

    // Redirect if there is no locale
    if (pathnameIsMissingLocale) {
        const locale = getLocale(request);

        return NextResponse.redirect(
            new URL(
                `/${locale}${pathname.startsWith('/') ? '' : '/'}${pathname}`,
                request.url
            )
        );
    }
}

export const config = {
    // Matcher ignoring `/_next/` and `/api/`
    matcher: ['/((?!api|admin|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)'],
};
