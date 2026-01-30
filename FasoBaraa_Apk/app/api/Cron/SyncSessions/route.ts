import admin from "@/lib/Firebase/fire-admin";
import { redis } from "@/lib/redis/redis";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
    // 1. Security Check: Verify CRON_SECRET
    // Vercel sends the Authorization header as `Bearer <CRON_SECRET>`
    const authHeader = req.headers.get("authorization");
    if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
        return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
    }

    try {
        console.log("[Cron] Starting Redis -> Firestore Sync...");

        // 2. Scan for all active sessions
        // Keys follow the pattern: session:{userId}
        let cursor = 0;
        const keys: string[] = [];

        do {
            const [nextCursor, foundKeys] = await redis.scan(cursor, { match: "session:*", count: 100 });
            cursor = Number(nextCursor);
            keys.push(...foundKeys);
        } while (cursor !== 0);

        if (keys.length === 0) {
            console.log("[Cron] No active sessions found.");
            return NextResponse.json({ ok: true, message: "No sessions to sync." });
        }

        console.log(`[Cron] Found ${keys.length} sessions. Processing...`);

        let syncedCount = 0;
        let errorCount = 0;

        // 3. Process each session
        const promises = keys.map(async (key) => {
            try {
                // Extract UserId from key "session:userId"
                const userId = key.split(":")[1];
                if (!userId) return;

                // Get data from Redis
                const sessionData = await redis.get(key);
                if (!sessionData) return;

                // Write to Firestore (Merge to allow partial updates)
                await admin.firestore().collection('Users').doc(userId).set(sessionData as object, { merge: true });

                syncedCount++;
            } catch (err) {
                console.error(`[Cron] Error syncing key ${key}:`, err);
                errorCount++;
            }
        });

        await Promise.all(promises);

        console.log(`[Cron] Sync complete. Synced: ${syncedCount}, Errors: ${errorCount}`);

        return NextResponse.json({
            ok: true,
            message: "Sync complete",
            stats: { found: keys.length, synced: syncedCount, errors: errorCount }
        });

    } catch (error) {
        console.error("[Cron] Critical Error:", error);
        return NextResponse.json({ ok: false, error: "Internal Server Error" }, { status: 500 });
    }
}
