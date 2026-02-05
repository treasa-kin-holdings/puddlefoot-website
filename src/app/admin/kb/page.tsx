"use client";

import { useEffect, useState } from "react";
import { getArticles, SupportArticle } from "@/lib/firestore";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Link from "next/link";
import { Loader2, Plus, Edit } from "lucide-react";

export default function AdminKBPage() {
    const [articles, setArticles] = useState<SupportArticle[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function load() {
            const data = await getArticles(); // Fetches published only technically, need admin version? 
            // Reuse getArticles for now, or fetch raw collection
            setArticles(data);
            setLoading(false);
        }
        load();
    }, []);

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold">Knowledge Base Manager</h1>
                <Link href="/admin/kb/new">
                    <Button><Plus className="mr-2 h-4 w-4" /> New Article</Button>
                </Link>
            </div>

            {loading ? <Loader2 className="animate-spin" /> : (
                <div className="bg-card rounded-md border">
                    {articles.map((article) => (
                        <div key={article.id} className="p-4 border-b last:border-0 flex items-center justify-between hover:bg-muted/50">
                            <div>
                                <p className="font-medium">{article.title}</p>
                                <p className="text-sm text-muted-foreground">/{article.slug}</p>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className={`text-xs px-2 py-1 rounded-full ${article.published ? 'bg-green-100 text-green-800' : 'bg-muted text-muted-foreground'}`}>
                                    {article.published ? 'Published' : 'Draft'}
                                </span>
                                <Button variant="ghost" size="sm"><Edit className="h-4 w-4" /></Button>
                            </div>
                        </div>
                    ))}
                    {articles.length === 0 && <div className="p-8 text-center text-muted-foreground">No articles found.</div>}
                </div>
            )}
        </div>
    );
}
