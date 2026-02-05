import { Locale } from "@/i18n-config";
import { getDictionary } from "@/lib/dictionary";

export default async function Support({ params }: { params: { lang: Locale } }) {
    const dictionary = await getDictionary(params.lang);

    return (
        <div className="container mx-auto px-4 py-12">
            <h1 className="text-4xl font-serif font-bold text-primary mb-6">{dictionary.pages.support.title}</h1>
            <p className="text-xl text-text-secondary mb-8">{dictionary.pages.support.intro}</p>

            <div className="space-y-6 max-w-2xl">
                <details className="bg-white p-6 rounded-xl border border-border group">
                    <summary className="font-bold text-lg cursor-pointer list-none flex justify-between items-center text-primary">
                        {dictionary.pages.support.faq_password_q}
                        <span className="group-open:rotate-180 transition-transform">▼</span>
                    </summary>
                    <p className="mt-4 text-text-secondary">
                        {dictionary.pages.support.faq_password_a}
                    </p>
                </details>
                <details className="bg-white p-6 rounded-xl border border-border group">
                    <summary className="font-bold text-lg cursor-pointer list-none flex justify-between items-center text-primary">
                        {dictionary.pages.support.faq_data_q}
                        <span className="group-open:rotate-180 transition-transform">▼</span>
                    </summary>
                    <p className="mt-4 text-text-secondary">
                        {dictionary.pages.support.faq_data_a}
                    </p>
                </details>
            </div>
        </div>
    );
}
