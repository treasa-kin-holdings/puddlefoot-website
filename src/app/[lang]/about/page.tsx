import { Locale } from "@/i18n-config";
import { getDictionary } from "@/lib/dictionary";

export default async function About({ params }: { params: { lang: Locale } }) {
    const dictionary = await getDictionary(params.lang);

    return (
        <div className="container mx-auto px-4 py-12 max-w-3xl">
            <h1 className="text-4xl font-serif font-bold text-primary mb-6">{dictionary.pages.about.title}</h1>
            <div className="prose prose-stone lg:prose-xl">
                <p className="text-xl text-text-secondary mb-8 font-light">
                    {dictionary.pages.about.intro}
                </p>
                <p>
                    {dictionary.pages.about.story_body}
                </p>
                <h2 className="text-2xl font-serif font-bold text-primary mt-8 mb-4">{dictionary.pages.about.mission_title}</h2>
                <p>
                    {dictionary.pages.about.mission_body}
                </p>

                <hr className="my-12 border-border" />

                <h2 className="text-3xl font-serif font-bold text-primary mb-6">{dictionary.pages.how_it_helps.title}</h2>
                <p className="text-xl text-text-secondary mb-8 font-light">
                    {dictionary.pages.how_it_helps.intro}
                </p>
                <div className="bg-card p-8 rounded-2xl not-prose">
                    <p className="text-text">
                        {dictionary.pages.how_it_helps.placeholder_content}
                    </p>
                </div>
            </div>
        </div>
    );
}
