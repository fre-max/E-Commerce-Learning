/**
 * API pour sauvegarder UN store individuel dans Firestore
 * 
 * Route : POST /api/Sync/SaveStore
 * Body : { storeName: string, data: any }
 */

import admin from '@/lib/Firebase/fire-admin';
import { Verify } from '@/lib/jose/Jose_function';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
    const db = admin.firestore();

    try {
        console.log('🌐 [SaveStore] Requête reçue');

        // ========================================
        // 1️⃣ VÉRIFICATION AUTHENTIFICATION
        // ========================================
        const cookie = request.cookies.get("Auth")?.value;
        console.log('🍪 [SaveStore] Cookie présent:', !!cookie);

        if (!cookie) {
            console.log('❌ [SaveStore] Pas de cookie Auth');
            return NextResponse.json({ error: "Non authentifié" }, { status: 401 });
        }

        const token = await Verify(cookie, process.env.JWT_SECRET_KEY as string);
        console.log('🔐 [SaveStore] Token vérifié:', !!token);

        if (!token) {
            console.log('❌ [SaveStore] Token invalide');
            return NextResponse.json({ error: "Token invalide" }, { status: 401 });
        }

        const userId = token.UserId as string;
        console.log('👤 [SaveStore] UserId:', userId);

        // ========================================
        // 2️⃣ RÉCUPÉRATION DES DONNÉES
        // ========================================
        const { storeName, data, multiple } = await request.json();

        if (multiple && typeof data === 'object') {
            console.log('📦 [SaveStore] Sauvegarde multiple détectée');
            const batch = db.batch();
            let count = 0;

            for (const [sName, sData] of Object.entries(data)) {
                if (!sData) continue;

                console.log(`📚 [SaveStore] Ajout au batch: users/${userId}/stores/${sName}`);
                const docRef = db.collection('users').doc(userId).collection('stores').doc(sName);

                // On nettoie les fonctions si présentes (sécurité JSON.stringify)
                const cleanData = JSON.parse(JSON.stringify(sData));

                batch.set(docRef, {
                    ...cleanData,
                    lastUpdated: new Date().toISOString(),
                }, { merge: true });
                count++;
            }

            if (count > 0) {
                await batch.commit();
                console.log(`✅ [SaveStore] Batch de ${count} stores réussi`);
            }

            return NextResponse.json({
                success: true,
                multiple: true,
                count,
                timestamp: new Date().toISOString(),
            });
        }

        console.log('📦 [SaveStore] Store:', storeName, 'Taille:', JSON.stringify(data).length);

        if (!storeName || !data) {
            console.log('❌ [SaveStore] Données manquantes');
            return NextResponse.json({ error: "Données manquantes" }, { status: 400 });
        }

        // ========================================
        // 3️⃣ SAUVEGARDE DANS FIRESTORE
        // ========================================
        console.log(`📚 [SaveStore] Sauvegarde dans users/${userId}/stores/${storeName}`);

        await db
            .collection('users')
            .doc(userId)
            .collection('stores')
            .doc(storeName)
            .set({
                ...data,
                lastUpdated: new Date().toISOString(),
            }, { merge: true });

        console.log(`✅ [SaveStore] ${storeName} sauvegardé avec succès`);

        return NextResponse.json({
            success: true,
            storeName,
            timestamp: new Date().toISOString(),
        });

    } catch (error) {
        console.error('💥 [SaveStore] Erreur:', error);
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

