// API Route : GET /api/tokens/history
// Récupère l'historique des transactions de jetons

import { getTransactionHistory } from '@/lib/Firebase/tokenFirestore';
import { NextRequest, NextResponse } from 'next/server';

import { Verify } from '@/lib/jose/Jose_function';


export async function GET(request: NextRequest) {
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

        // Récupérer les paramètres de pagination
        const { searchParams } = new URL(request.url);
        const limit = parseInt(searchParams.get('limit') || '20', 10);
        const offset = parseInt(searchParams.get('offset') || '0', 10);

        // Validation des paramètres
        if (limit < 1 || limit > 100) {
            return NextResponse.json(
                { error: 'Limite invalide (1-100)' },
                { status: 400 }
            );
        }

        // Récupérer l'historique
        const transactions = await getTransactionHistory(userId, limit, offset);

        return NextResponse.json({
            transactions,
            hasMore: transactions.length === limit,
            total: transactions.length,
        });

    } catch (error) {
        console.error('Erreur dans /api/tokens/history:', error);

        return NextResponse.json(
            {
                error: 'Erreur lors de la récupération de l\'historique',
                details: error instanceof Error ? error.message : 'Erreur inconnue',
            },
            { status: 500 }
        );
    }
}
