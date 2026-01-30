/**
 * API Route pour logger les erreurs côté client
 */

import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
    try {
        const logEntry = await request.json();

        // Stocker dans la base de données si nécessaire
        // Pour l'instant, juste logger côté serveur
        console.error('[Client Error]', logEntry);

        // TODO: Sauvegarder dans Firestore ou autre système de monitoring
        // await saveErrorLog(logEntry);

        return NextResponse.json({ success: true });
    } catch (error) {
        console.error('Erreur lors du logging:', error);
        return NextResponse.json({ success: false }, { status: 500 });
    }
}
