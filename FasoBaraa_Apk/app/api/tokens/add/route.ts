// API Route : POST /api/tokens/add
// Ajoute des jetons (achat, bonus admin)

import { addTokens } from '@/lib/Firebase/tokenFirestore';
import { tokenAddRateLimit } from '@/lib/ratelimit/tokenRateLimit';
import { TOKEN_ERROR_MESSAGES, TransactionType } from '@/lib/TokenConfig/tokenConfig';
import { AddTokensRequest } from '@/Types/tokens';
import { NextRequest, NextResponse } from 'next/server';

import { Verify } from '@/lib/jose/Jose_function';


export async function POST(request: NextRequest) {
    try {
        const cookie = request.cookies.get("Auth")?.value;

        if (!cookie) {
            return NextResponse.json({ ok: false, error: "No Token" }, { status: 401 });
        }

        const token = await Verify(cookie, process.env.JWT_SECRET_KEY as string);

        if (!token || !token.UserId) {
            return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
        }

        const userId = token.UserId as string;

        // Vérifier le rate limiting
        const rateLimitResult = await tokenAddRateLimit.limit(userId);

        if (!rateLimitResult.success) {
            return NextResponse.json(
                {
                    error: TOKEN_ERROR_MESSAGES.RATE_LIMIT_EXCEEDED,
                    retryAfter: Math.ceil((rateLimitResult.reset - Date.now()) / 1000),
                },
                { status: 429 }
            );
        }

        // Récupérer les données de la requête
        const body: AddTokensRequest = await request.json();
        const { amount, reason, type, paymentId, metadata } = body;

        // Validation des données
        if (!amount || amount <= 0) {
            return NextResponse.json(
                { error: TOKEN_ERROR_MESSAGES.INVALID_AMOUNT },
                { status: 400 }
            );
        }

        if (!reason) {
            return NextResponse.json(
                { error: 'Raison requise' },
                { status: 400 }
            );
        }

        // Ajouter des métadonnées de sécurité
        const enrichedMetadata = {
            ...metadata,
            paymentId,
            ipAddress: request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip'),
            userAgent: request.headers.get('user-agent'),
            timestamp: new Date().toISOString(),
        };

        // Ajouter les jetons (transaction atomique)
        const result = await addTokens(
            userId,
            amount,
            reason,
            type || TransactionType.EARN,
            enrichedMetadata
        );

        // Mettre à jour le cache Redis avec l'objet complet
        const { syncAccountToRedis } = await import('@/lib/Firebase/tokenFirestore');
        await syncAccountToRedis(userId, {
            balance: result.newBalance,
            totalEarned: result.newTotalEarned,
            totalSpent: result.newTotalSpent,
            lastUpdated: new Date().toISOString()
        });

        return NextResponse.json({
            success: true,
            newBalance: result.newBalance,
            transactionId: result.transactionId,
            message: `${amount} jetons ajoutés avec succès`,
        });

    } catch (error) {
        console.error('Erreur dans /api/tokens/add:', error);

        return NextResponse.json(
            {
                error: TOKEN_ERROR_MESSAGES.TRANSACTION_FAILED,
                details: error instanceof Error ? error.message : 'Erreur inconnue',
                success: false,
            },
            { status: 500 }
        );
    }
}
