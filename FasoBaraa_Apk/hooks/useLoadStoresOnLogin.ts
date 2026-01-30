/**
 * Hook pour charger les données des stores à la connexion
 * 
 * Utilisation dans ClientLayout :
 * useLoadStoresOnLogin(initialUserId);
 */
'use client';

import { useProfileStore } from '@/app/Candidat/Mon_Profile/_profile/_Core/useProfileStore';
import { useTokenStore } from '@/lib/zustand/Token/TokenStore';
import { useEffect } from 'react';

export function useLoadStoresOnLogin(userId: string | undefined) {

    useEffect(() => {
        // Si pas d'utilisateur, skip
        if (!userId || userId === 'anon') {
            console.log('⏸️ [LoadStores] Pas de userId, skip');
            return;
        }

        console.log('🚀 [LoadStores] Chargement des stores pour:', userId);

        // Charger les données des stores depuis Firestore
        const loadStores = async () => {
            try {
                // 1️⃣ Charger le profil
                console.log('👤 [LoadStores] Chargement ProfileStore...');
                await useProfileStore.getState().fetchFromFirestore();

                // 2️⃣ Charger les tokens
                console.log('🪙 [LoadStores] Chargement TokenStore...');
                await useTokenStore.getState().fetchBalance();

                console.log('✅ [LoadStores] Tous les stores chargés !');
            } catch (error) {
                console.error('❌ [LoadStores] Erreur chargement:', error);
            }
        };

        loadStores();
    }, [userId]);
}

