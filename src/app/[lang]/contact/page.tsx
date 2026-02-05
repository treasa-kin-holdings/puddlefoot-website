import { Locale } from "@/i18n-config";
import { getDictionary } from "@/lib/dictionary";

export default async function Contact({ params }: { params: { lang: Locale } }) {
    const dictionary = await getDictionary(params.lang);

    return (
        <div className="container mx-auto px-4 py-12 max-w-2xl">
            <h1 className="text-4xl font-serif font-bold text-primary mb-6">{dictionary.pages.contact.title}</h1>
            <p className="text-xl text-text-secondary mb-8">{dictionary.pages.contact.intro}</p>

            <form className="space-y-6">
                <div>
                    <label htmlFor="name" className="block text-sm font-medium text-text-secondary mb-2">{dictionary.pages.contact.form_name}</label>
                    <input type="text" id="name" className="w-full p-3 rounded-lg border border-border bg-white focus:outline-none focus:ring-2 focus:ring-primary/50" />
                </div>
                <div>
                    <label htmlFor="email" className="block text-sm font-medium text-text-secondary mb-2">{dictionary.pages.contact.form_email}</label>
                    <input type="email" id="email" className="w-full p-3 rounded-lg border border-border bg-white focus:outline-none focus:ring-2 focus:ring-primary/50" />
                </div>
                <div>
                    <label htmlFor="message" className="block text-sm font-medium text-text-secondary mb-2">{dictionary.pages.contact.form_message}</label>
                    <textarea id="message" rows={5} className="w-full p-3 rounded-lg border border-border bg-white focus:outline-none focus:ring-2 focus:ring-primary/50" ></textarea>
                </div>
                <button type="submit" className="bg-primary text-white px-8 py-3 rounded-full font-bold hover:bg-primary/90 transition-colors">
                    {dictionary.pages.contact.form_submit}
                </button>
            </form>
        </div>
    );
}
