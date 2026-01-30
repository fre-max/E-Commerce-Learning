// API Route : GET /api/tokens/balance
// Récupère le solde de jetons de l'utilisateur connecté

import { getOrCreateTokenAccount, syncAccountToRedis } from '@/lib/Firebase/tokenFirestore';
import { Verify } from '@/lib/jose/Jose_function';
import { tokenBalanceRateLimit } from '@/lib/ratelimit/tokenRateLimit';
import { TOKEN_ERROR_MESSAGES } from '@/lib/TokenConfig/tokenConfig';
import { NextRequest, NextResponse } from 'next/server';





export async function GET(request: NextRequest) {

    const cookie = request.cookies.get("Auth")?.value;

    // Log pour débugger
    // console.log('[API Balance] Request received, cookie present:', !!cookie);

    try {


        if (!cookie) return NextResponse.json({ ok: false, error: "No Token" }, { status: 401 });

        const token = cookie ? await Verify(cookie, process.env.JWT_SECRET_KEY as string) : null;

        if (!token) {
            return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
        }

        const userId = token.UserId as string;
        // console.log('[API Balance] User ID:', userId);
        // // Récupérer l'utilisateur authentifié
        // const authHeader = request.headers.get('authorization');

        // if (!authHeader) {
        //     return NextResponse.json(
        //         { error: TOKEN_ERROR_MESSAGES.UNAUTHORIZED },
        //         { status: 401 }
        //     );
        // }

        // // Extraire le token Firebase
        // const token = authHeader.replace('Bearer ', '');

        // // TODO: Vérifier le token Firebase côté serveur
        // // Pour l'instant, on utilise un système simplifié
        // // Dans une vraie implémentation, utilisez firebase-admin pour vérifier le token

        // // Simuler l'extraction de l'userId depuis le token
        // // IMPORTANT: Remplacer par une vraie vérification
        // const userId = request.headers.get('x-user-id');

        if (!userId) {
            return NextResponse.json(
                { error: TOKEN_ERROR_MESSAGES.UNAUTHORIZED },
                { status: 401 }
            );
        }

        // Vérifier le rate limiting
        const rateLimitResult = await tokenBalanceRateLimit.limit(userId);

        if (!rateLimitResult.success) {
            return NextResponse.json(
                {
                    error: TOKEN_ERROR_MESSAGES.RATE_LIMIT_EXCEEDED,
                    retryAfter: Math.ceil((rateLimitResult.reset - Date.now()) / 1000),
                },
                { status: 429 }
            );
        }

        // Essayer de récupérer depuis Redis d'abord (cache)
        // const cachedAccount = await getAccountFromRedis(userId);

        let account;
        // if (cachedAccount) {
        //         console.log('[API Balance] Using cached account from Redis');
        //         return NextResponse.json({
        //             balance: cachedAccount.balance,
        //             totalEarned: cachedAccount.totalEarned,
        //             totalSpent: cachedAccount.totalSpent,
        //             lastUpdated: cachedAccount.lastUpdated,
        //         });
        // / }

        // Si pas en cache, récupérer depuis Firestore
        console.log('[API Balance] Fetching from Firestore');
        account = await getOrCreateTokenAccount(userId);

        // Mettre en cache
        await syncAccountToRedis(userId, {
            balance: account.balance,
            totalEarned: account.totalEarned,
            totalSpent: account.totalSpent,
            referralCount: account.referralCount || 0,
            lastUpdated: account.lastUpdated.toDate().toISOString(),
        });

        return NextResponse.json({
            balance: account.balance,
            totalEarned: account.totalEarned,
            totalSpent: account.totalSpent,
            referralCount: account.referralCount || 0,
            lastUpdated: account.lastUpdated.toDate().toISOString(),
        });

    } catch (error) {
        console.error('Erreur dans /api/tokens/balance:', error);

        return NextResponse.json(
            {
                error: 'Erreur lors de la récupération du solde',
                details: error instanceof Error ? error.message : 'Erreur inconnue',
            },
            { status: 500 }
        );
    }
}
