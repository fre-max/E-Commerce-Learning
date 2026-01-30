/**
 * API Route pour restaurer les données depuis Firestore (DIRECTEMENT)
 * Version simplifiée SANS cache Redis
 */

import admin from '@/lib/Firebase/fire-admin';
import { Verify } from '@/lib/jose/Jose_function';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
    const db = admin.firestore();

    try {
        // Vérifier l'authentification
        const cookie = request.cookies.get("Auth")?.value;
        if (!cookie) {
            return NextResponse.json({ error: "Non authentifié" }, { status: 401 });
        }

        const token = await Verify(cookie, process.env.JWT_SECRET_KEY as string);
        if (!token) {
            return NextResponse.json({ error: "Token invalide" }, { status: 401 });
        }

        const userId = token.UserId as string;

        console.log(`[Restore] Restauration Firestore pour user ${userId}`);

        // ✅ Lecture DIRECTE depuis Firestore (pas de cache)
        const storesRef = db.collection('users').doc(userId).collection('stores');
        const snapshot = await storesRef.get();

        if (snapshot.empty) {
            console.log(`[Restore] Aucune donnée trouvée pour ${userId}`);
            return NextResponse.json({
                success: false,
                message: 'Aucune donnée sauvegardée',
            });
        }

        const storeData: Record<string, any> = {};
        snapshot.forEach(doc => {
            console.log('📄 [API FromFirestore] Document:', doc.id, 'Size:', JSON.stringify(doc.data()).length);
            storeData[doc.id] = doc.data();
        });

        console.log('✅ [API FromFirestore] Données complètes:', {
            userId,
            storesCount: Object.keys(storeData).length,
            stores: Object.keys(storeData),
            totalSize: JSON.stringify(storeData).length
        });

        return NextResponse.json({
            success: true,
            storeData,
            source: 'firestore',
            timestamp: new Date().toISOString(),
        });

    } catch (error) {
        console.error('[Restore] ❌ Erreur Firestore:', error);
        return NextResponse.json(
            {
                success: false,
                error: 'Erreur serveur',
                details: error instanceof Error ? error.message : 'Erreur inconnue',
            },
            { status: 500 }
        );
    }
}
