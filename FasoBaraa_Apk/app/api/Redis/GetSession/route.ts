export async function GET(req: Request) {
    const userId = "guest";
    const data = await redis.get(`session:${userId}`);
    return NextResponse.json(data || {});
}
import { redis } from "@/lib/redis/redis";
import { NextResponse } from "next/server";
