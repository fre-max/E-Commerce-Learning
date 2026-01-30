/**
 * API Route pour sauvegarder directement dans Firestore (SANS Redis)
 * Remplace l'ancienne route Redis/PostSession
 */

import admin from '@/lib/Firebase/fire-admin';
import { Verify } from '@/lib/jose/Jose_function';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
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
        const { data } = await request.json();

        if (!data) {
            return NextResponse.json({ error: "Aucune donnée fournie" }, { status: 400 });
        }

        console.log(`[Sync] Sauvegarde directe Firestore pour user ${userId}`);

        // ✅ Écriture DIRECTE dans Firestore (batch pour performance)
        const db = admin.firestore();
        const batch = db.batch();
        const storesRef = db.collection('users').doc(userId).collection('stores');

        // Sauvegarder chaque store comme document séparé
        Object.entries(data).forEach(([storeName, storeData]) => {
            const docRef = storesRef.doc(storeName);
            batch.set(docRef, {
                ...(storeData as object),
                lastUpdated: new Date(),
            }, { merge: true });
        });

        await batch.commit();

        console.log(`[Sync] ✅ Données sauvegardées dans Firestore (${Object.keys(data).length} stores)`);

        return NextResponse.json({
            success: true,
            message: 'Synchronisation réussie',
            storesCount: Object.keys(data).length,
        });

    } catch (error) {
        console.error('[Sync] ❌ Erreur Firestore:', error);
        return NextResponse.json({
            success: false,
            error: 'Erreur serveur',
            details: error instanceof Error ? error.message : 'Erreur inconnue',
        }, { status: 500 });
    }
}
