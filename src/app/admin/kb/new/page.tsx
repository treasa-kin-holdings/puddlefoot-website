"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";

export default function NewArticlePage() {
    return (
        <div className="max-w-2xl mx-auto space-y-6">
            <h1 className="text-2xl font-bold">New Article</h1>
            <Card>
                <CardContent className="pt-6 space-y-4">
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Title</label>
                        <Input placeholder="e.g. How to reset password" />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Slug</label>
                        <Input placeholder="how-to-reset-password" />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Content (Markdown)</label>
                        <textarea className="w-full h-64 p-3 border rounded-md font-mono text-sm" placeholder="# Header\n\nBody..."></textarea>
                    </div>
                    <div className="flex justify-end gap-2">
                        <Button variant="outline">Save Draft</Button>
                        <Button>Publish</Button>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
