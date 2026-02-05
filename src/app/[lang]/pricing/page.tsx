import { Locale } from "@/i18n-config";
import { getDictionary } from "@/lib/dictionary";
import Link from "next/link";
import { Check } from "lucide-react";

export default async function Pricing({ params }: { params: { lang: Locale } }) {
    const dictionary = await getDictionary(params.lang);

    return (
        <div className="container mx-auto px-4 py-12">
            <div className="text-center mb-16">
                <h1 className="text-4xl font-serif font-bold text-primary mb-6">{dictionary.pages.pricing.title}</h1>
                <p className="text-xl text-text-secondary max-w-2xl mx-auto">{dictionary.pages.pricing.intro}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                {/* Free Tier */}
                <div className="bg-white p-8 rounded-2xl border border-border flex flex-col items-center">
                    <h2 className="text-2xl font-bold text-primary mb-4">{dictionary.pages.pricing.tier_free_name}</h2>
                    <div className="text-4xl font-bold text-text mb-2">{dictionary.pages.pricing.tier_free_price}</div>
                    <p className="text-text-secondary mb-8">{dictionary.pages.pricing.tier_free_period}</p>
                    <ul className="space-y-4 mb-8 w-full">
                        <li className="flex items-center gap-2"><Check className="w-5 h-5 text-secondary" /> {dictionary.pages.pricing.feature_5_plants}</li>
                        <li className="flex items-center gap-2"><Check className="w-5 h-5 text-secondary" /> {dictionary.pages.pricing.feature_basic_care}</li>
                        <li className="flex items-center gap-2"><Check className="w-5 h-5 text-secondary" /> {dictionary.pages.pricing.feature_community}</li>
                    </ul>
                    <Link
                        href="https://apps.apple.com"
                        className="w-full bg-secondary text-white px-6 py-3 rounded-full font-bold hover:bg-secondary/90 transition-colors text-center"
                    >
                        {dictionary.common.get_app}
                    </Link>
                </div>

                {/* Paid Tier */}
                <div className="bg-[#FAF8F5] p-8 rounded-2xl border-2 border-primary flex flex-col items-center relative shadow-lg">
                    <div className="absolute -top-4 bg-primary text-white px-4 py-1 rounded-full text-sm font-bold">{dictionary.pages.pricing.most_popular}</div>
                    <h2 className="text-2xl font-bold text-primary mb-4">{dictionary.pages.pricing.tier_paid_name}</h2>
                    <div className="text-lg font-bold text-text mb-2 min-h-[3rem] flex items-center">{dictionary.pages.pricing.tier_paid_price}</div>
                    <p className="text-text-secondary mb-8">{dictionary.pages.pricing.tier_paid_period}</p>
                    <ul className="space-y-4 mb-8 w-full">
                        <li className="flex items-center gap-2"><Check className="w-5 h-5 text-primary" /> {dictionary.pages.pricing.feature_unlimited_plants}</li>
                        <li className="flex items-center gap-2"><Check className="w-5 h-5 text-primary" /> {dictionary.pages.pricing.feature_advanced_diagnosis}</li>
                        <li className="flex items-center gap-2"><Check className="w-5 h-5 text-primary" /> {dictionary.pages.pricing.feature_weather_alerts}</li>
                    </ul>
                    <Link
                        href="https://apps.apple.com"
                        className="w-full bg-primary text-white px-6 py-3 rounded-full font-bold hover:bg-primary/90 transition-colors text-center"
                    >
                        {dictionary.common.get_app}
                    </Link>
                </div>
            </div>
        </div>
    );
}
