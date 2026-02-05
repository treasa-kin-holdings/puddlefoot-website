"use client";

import { useEffect, useState } from "react";
import { collection, getDocs, orderBy, query, limit } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { TicketData } from "@/lib/firestore";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

import Link from "next/link";
import { Loader2 } from "lucide-react";

// Need to create Badge component quickly or use span
function StatusBadge({ status }: { status: string }) {
    const colors: Record<string, string> = {
        new: "bg-blue-100 text-blue-800",
        open: "bg-yellow-100 text-yellow-800",
        closed: "bg-green-100 text-green-800",
    };
    return (
        <span className={`px-2 py-1 rounded-full text-xs font-bold uppercase ${colors[status] || "bg-muted text-muted-foreground"}`}>
            {status}
        </span>
    );
}

interface Ticket extends TicketData {
    id: string;
}

export default function AdminTicketsPage() {
    const [tickets, setTickets] = useState<Ticket[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function load() {
            const q = query(collection(db, "support_tickets"), orderBy("createdAt", "desc"), limit(50));
            const snapshot = await getDocs(q);
            setTickets(snapshot.docs.map(d => ({ id: d.id, ...d.data() } as Ticket)));
            setLoading(false);
        }
        load();
    }, []);

    if (loading) return <div className="p-8"><Loader2 className="animate-spin" /></div>;

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold">Ticket Triage</h1>
            </div>

            <div className="grid gap-4">
                {tickets.map((ticket) => (
                    <Link key={ticket.id} href={`/admin/tickets/${ticket.id}`}>
                        <Card className="hover:bg-muted/50 transition-colors">
                            <CardContent className="p-4 flex items-center justify-between">
                                <div className="space-y-1">
                                    <div className="flex items-center gap-2">
                                        <span className="font-bold">{ticket.subject}</span>
                                        <StatusBadge status={ticket.status} />
                                    </div>
                                    <p className="text-sm text-muted-foreground">From: {ticket.email}</p>
                                </div>
                                <div className="text-sm text-muted-foreground">
                                    {ticket.createdAt?.toDate ? ticket.createdAt.toDate().toLocaleDateString() : 'Just now'}
                                </div>
                            </CardContent>
                        </Card>
                    </Link>
                ))}
                {tickets.length === 0 && <p className="text-gray-500">No tickets found.</p>}
            </div>
        </div>
    );
}
