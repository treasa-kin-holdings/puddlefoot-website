"use client";

import { useEffect, useState } from "react";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { TicketData } from "@/lib/firestore";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, Sparkles, Send } from "lucide-react";

export default function TicketDetailPage({ params }: { params: { id: string } }) {
    const [ticket, setTicket] = useState<TicketData | null>(null);
    const [reply, setReply] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function load() {
            const ref = doc(db, "support_tickets", params.id);
            const snap = await getDoc(ref);
            if (snap.exists()) {
                setTicket(snap.data() as TicketData);
            }
            setLoading(false);
        }
        load();
    }, [params.id]);

    if (loading) return <div className="p-8"><Loader2 className="animate-spin" /></div>;
    if (!ticket) return <div className="p-8">Ticket not found</div>;

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
                <Card>
                    <CardHeader>
                        <CardTitle className="text-xl">{ticket.subject}</CardTitle>
                        <div className="text-sm text-muted-foreground">
                            From: {ticket.name} &lt;{ticket.email}&gt;
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="bg-muted/30 p-4 rounded-md whitespace-pre-wrap">
                            {ticket.message}
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader><CardTitle>Reply</CardTitle></CardHeader>
                    <CardContent>
                        <textarea
                            className="w-full h-32 p-3 border rounded-md"
                            placeholder="Type your reply..."
                            value={reply}
                            onChange={e => setReply(e.target.value)}
                        ></textarea>
                        <div className="flex justify-between mt-4">
                            <Button variant="outline"><Sparkles className="w-4 h-4 mr-2" /> AI Draft</Button>
                            <Button><Send className="w-4 h-4 mr-2" /> Send Reply</Button>
                        </div>
                    </CardContent>
                </Card>
            </div>

            <div className="space-y-6">
                <Card className="bg-accent/10 border-accent/20">
                    <CardHeader><CardTitle className="text-sm font-bold text-foreground flex items-center"><Sparkles className="w-4 h-4 mr-2" /> AI Insights</CardTitle></CardHeader>
                    <CardContent className="text-sm space-y-4">
                        <div>
                            <span className="font-semibold text-foreground">Summary:</span>
                            <p className="text-muted-foreground">User is asking about billing reset cycles.</p>
                        </div>
                        <div>
                            <span className="font-semibold text-foreground">Suggested Actions:</span>
                            <ul className="list-disc list-inside text-muted-foreground mt-1">
                                <li>Send KB article: &quot;Billing Cycles&quot;</li>
                                <li>Check Stripe status</li>
                            </ul>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader><CardTitle className="text-sm">Ticket Info</CardTitle></CardHeader>
                    <CardContent className="text-sm space-y-2">
                        <div className="flex justify-between">
                            <span>Status:</span>
                            <span className="font-medium uppercase">{ticket.status}</span>
                        </div>
                        <div className="flex justify-between">
                            <span>Priority:</span>
                            <span className="font-medium uppercase">{ticket.priority}</span>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
