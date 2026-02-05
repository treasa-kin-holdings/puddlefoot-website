
import type { Metadata } from 'next';
import { Locale } from "../../../i18n-config";
import { getDictionary } from "@/lib/dictionary";

type Props = {
    params: {
        lang: Locale;
    };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const dictionary = await getDictionary(params.lang);
    return {
        title: dictionary.accessibility.metaTitle,
        description: dictionary.accessibility.metaDescription,
    };
}

export default async function AccessibilityPage({ params }: Props) {
    const dictionary = await getDictionary(params.lang);
    const { accessibility } = dictionary as any;

    return (
        <main className="min-h-screen py-16 px-4 md:px-8" style={{ backgroundColor: '#F5F0EB', color: '#3B352F' }}>
            <div className="max-w-3xl mx-auto">
                <header className="mb-12">
                    <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">
                        {accessibility.title}
                    </h1>
                    {accessibility.lastUpdatedLabel && accessibility.lastUpdatedDate && (
                        <p className="text-sm text-text-secondary font-sans">
                            {accessibility.lastUpdatedLabel}: {accessibility.lastUpdatedDate}
                        </p>
                    )}
                </header>

                <div className="space-y-8 font-sans leading-relaxed text-lg">
                    {/* Intro */}
                    <div className="space-y-4">
                        {accessibility.intro.map((paragraph: string, index: number) => (
                            <p key={`intro-${index}`}>{paragraph}</p>
                        ))}
                    </div>

                    {/* Sections */}
                    {accessibility.sections.map((section: any, index: number) => (
                        <section key={`section-${index}`} className="space-y-4">
                            <h2 className="text-2xl font-serif font-bold mt-8 mb-4">
                                {section.heading}
                            </h2>

                            {section.paragraphs && section.paragraphs.length > 0 && (
                                <div className="space-y-4">
                                    {section.paragraphs.map((p: string, pIndex: number) => (
                                        <p key={`p-${index}-${pIndex}`}>{p}</p>
                                    ))}
                                </div>
                            )}

                            {section.bullets && section.bullets.length > 0 && (
                                <ul className="list-disc pl-6 space-y-2 mt-2 marker:text-primary">
                                    {section.bullets.map((bullet: string, bIndex: number) => (
                                        <li key={`b-${index}-${bIndex}`}>{bullet}</li>
                                    ))}
                                </ul>
                            )}
                        </section>
                    ))}
                </div>
            </div>
        </main>
    );
}
