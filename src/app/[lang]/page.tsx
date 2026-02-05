import { Locale } from "../../i18n-config";
import { getDictionary } from "@/lib/dictionary";
import Link from "next/link";
import Image from "next/image";
import { Sprout, CloudRain, Heart, ShieldCheck, Sun } from "lucide-react";
import logo from "@/assets/logo.png";

export default async function Home({ params }: { params: { lang: Locale } }) {
    const dictionary = await getDictionary(params.lang);

    return (
        <div className="flex flex-col gap-16 py-12">

            {/* Hero Section */}
            <section className="container mx-auto px-4 py-12 md:py-24">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    <div className="text-center order-2 md:order-1">
                        <h1 className="text-4xl md:text-6xl font-serif font-bold text-primary mb-6">
                            {dictionary.home.hero.title}
                        </h1>
                        <p className="text-xl md:text-2xl text-text-secondary mb-10 leading-relaxed font-light">
                            {dictionary.home.hero.subtitle}
                        </p>
                        <div className="flex flex-col sm:flex-row justify-center gap-4">
                            <Link
                                href="https://apps.apple.com"
                                className="bg-primary text-primary-foreground px-8 py-4 rounded-full text-lg font-bold hover:bg-primary/90 transition-all shadow-lg hover:shadow-xl hover:-translate-y-1"
                            >
                                {dictionary.home.hero.cta_primary}
                            </Link>

                        </div>
                    </div>
                    <div className="flex justify-center order-1 md:order-2">
                        <div className="hero-logo-wrap w-full">
                            <Image
                                src={logo}
                                alt={dictionary.common.logo_alt}
                                width={500}
                                height={500}
                                className="w-full h-auto object-contain"
                                priority
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Feature Cards */}
            <section className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
                    <FeatureCard icon={<Sprout className="w-8 h-8" />} title={dictionary.home.features.plant_id} />
                    <FeatureCard icon={<CloudRain className="w-8 h-8" />} title={dictionary.home.features.care} />
                    <FeatureCard icon={<ShieldCheck className="w-8 h-8" />} title={dictionary.home.features.diagnose} />
                    <FeatureCard icon={<Sun className="w-8 h-8" />} title={dictionary.home.features.seasonal} />
                    <FeatureCard icon={<Heart className="w-8 h-8" />} title={dictionary.home.features.pet_safe} />
                </div>
            </section>

            {/* Seasonal Block - Universal */}
            <section className="bg-card py-16 rounded-3xl container mx-auto px-4 my-8">
                <div className="max-w-4xl mx-auto text-center">
                    <h2 className="text-3xl font-serif font-bold text-primary mb-4">{dictionary.home.seasonal.title}</h2>
                    <p className="text-lg text-text-secondary mb-8">
                        {dictionary.home.seasonal.subtitle}
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
                        <div className="bg-white/50 p-6 rounded-xl">
                            <h3 className="font-bold text-primary mb-2">{dictionary.home.seasonal.current_focus_title}</h3>
                            <p className="text-text-secondary">{dictionary.home.seasonal.current_focus_body}</p>
                        </div>
                        <div className="bg-white/50 p-6 rounded-xl">
                            <h3 className="font-bold text-primary mb-2">{dictionary.home.seasonal.tip_title}</h3>
                            <p className="text-text-secondary">{dictionary.home.seasonal.tip_body}</p>
                        </div>
                    </div>
                </div>
            </section>

        </div>
    );
}

function FeatureCard({ icon, title }: { icon: any, title: string }) {
    return (
        <div className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow text-center flex flex-col items-center gap-4 border border-transparent hover:border-border">
            <div className="text-secondary p-3 bg-muted rounded-full">
                {icon}
            </div>
            <h3 className="font-bold text-text-secondary">{title}</h3>
        </div>
    )
}
