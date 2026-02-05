import { db } from "./firebase";
import {
    collection,
    addDoc,
    query,
    where,
    getDocs,
    Timestamp,
    orderBy,
    limit,
    doc,
    getDoc
} from "firebase/firestore";

export interface TicketData {
    name: string;
    email: string;
    subject: string;
    message: string;
    status: "new" | "open" | "closed";
    priority: "low" | "medium" | "high";
    createdAt: any;
}

export interface SupportArticle {
    id: string;
    title: string;
    slug: string;
    body_md: string;
    category: string;
    published: boolean;
}

export async function createTicket(ticket: Omit<TicketData, "createdAt" | "status" | "priority">) {
    try {
        const docRef = await addDoc(collection(db, "support_tickets"), {
            ...ticket,
            status: "new",
            priority: "medium",
            createdAt: Timestamp.now(),
        });
        return docRef.id;
    } catch (e) {
        console.error("Error adding ticket: ", e);
        throw e;
    }
}

export async function getArticles(category?: string) {
    const articlesRef = collection(db, "support_articles");
    let q = query(articlesRef, where("published", "==", true), orderBy("createdAt", "desc"), limit(20));

    if (category) {
        q = query(q, where("category", "==", category));
    }

    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as SupportArticle));
}

export async function getArticleBySlug(slug: string) {
    const articlesRef = collection(db, "support_articles");
    const q = query(articlesRef, where("slug", "==", slug), where("published", "==", true), limit(1));

    const snapshot = await getDocs(q);
    if (snapshot.empty) return null;

    return { id: snapshot.docs[0].id, ...snapshot.docs[0].data() } as SupportArticle;
}
