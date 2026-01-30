import { Verify } from '@/lib/jose/Jose_function';
import { redis } from "@/lib/redis/redis";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
    // const first = await cookies();
    // const tok =  first.get('Auth')?.value;
    const cookie = req.cookies.get("Auth")?.value;

    // const head = (await cookies()).get('Auth')?.value;

    if (!cookie) NextResponse.json({ ok: false, error: "No Token" }, { status: 401 });

    const token = cookie ? await Verify(cookie, process.env.JWT_SECRET_KEY as string) : null;

    if (!token) {
        return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();

    const userId = token.UserId ?? "guest-user"; // remplacer par auth plus tard

    await redis.set(`session:${userId}`, body, {
        ex: 60 * 60 * 24, // expire dans 24h
    });

    return NextResponse.json({ ok: true });
}
