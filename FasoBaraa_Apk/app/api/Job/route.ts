import admin from "@/lib/Firebase/fire-admin";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
    const body = await req.json();
    if (req.method === "GET") {

    }
    if (req.method === 'POST') {
        try {

            const post = await admin.firestore().collection("Jobs").add(body);

            return NextResponse.json({ success: true, post }, { status: 200 })
        }
        catch (error) {
            console.error("Erreur lors de l'ajout du document :", error);
            return NextResponse.json({ success: false, error }, { status: 500 })

        }
    }
    return
}
