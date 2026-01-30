import { jobType } from '@/app/Offres/_Offres/Type';
import admin from "@/lib/Firebase/fire-admin";
import { redis } from "@/lib/redis/redis";
import { NextResponse } from "next/server";



export async function GET() {
    // const cookie = req.cookies.get("Auth")?.value;

    // if (!cookie) NextResponse.json({ ok: false, error: "No Token" }, { status: 401 });

    // const token = cookie ? await Verify(cookie, process.env.JWT_SECRET_KEY as string) : null;

    // if (!token) {
    //     console.error("Token invalide")
    //     return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
    // }

    try {
        const Jobs = await redis.get(`Les Baara`) as Array<jobType>;
        if (!Jobs || Jobs.length === 0) {
            const db = admin.firestore();
            const jobsSnapshot = await db.collection("Les Baara").get();
            const jobsData = jobsSnapshot.docs.map(doc => doc.data());
            await redis.set(`Les Baara`, jobsData, {
                ex: (60 * 60 * 24) * 2, // expire dans 48h
            });
            return NextResponse.json({ ok: true, Jobs: jobsData });
        }

        return NextResponse.json({ ok: true, Jobs });
    } catch (error) {

        console.error("Erreur lors de la récupération des offres :", error)
        return NextResponse.json({ ok: false, error: "Internal Server Error" }, { status: 500 });
    }
}
