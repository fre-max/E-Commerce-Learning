/**
 * Hook SIMPLE pour restaurer les données depuis Firestore à la connexion
 * 
 * Ce qu'il fait :
 * 1. Quand l'utilisateur se connecte, récupère ses données depuis Firestore
 * 2. Met à jour tous les stores Zustand avec ces données
 * 3. Ne restaure qu'une seule fois par session
 */
'use client';

import { useEffect, useState } from 'react';

// Import des stores
import { useApplicationDocumentStore } from '@/lib/zustand/ApplicationDocumentStore';
import { useCustomJobStore } from '@/lib/zustand/CustomJobStore';
import { useDocumentStore } from '@/app/Candidat/Mes_Documents/_Documents/_Core/useDocumentStore';
import { useCVBuildStore, useProfileStore, useTokenStore } from '@/lib/zustand/StoreContext';

export interface UseRestoreOnLoginOptions {
    enabled?: boolean; // Activer/désactiver la restauration
}

/**
 * Hook pour restaurer automatiquement les données à la connexion
 */
export function useRestoreOnLogin(
    userId: string | null | undefined,
    options: UseRestoreOnLoginOptions = {}
) {
    const { enabled = true } = options;

    // État du hook
    const [isRestoring, setIsRestoring] = useState(false);
    const [restoreError, setRestoreError] = useState<Error | null>(null);

    console.log('🔍 [Restore] Hook démarré - userId:', userId, 'enabled:', enabled);

    useEffect(() => {
        // ========================================
        // VÉRIFICATIONS PRÉALABLES
        // ========================================

        // Si désactivé, ne rien faire
        if (!enabled) {
            console.log('⏸️ [Restore] Désactivé');
            return;
        }

        // Si pas d'utilisateur connecté, ne rien faire
        if (!userId) {
            console.log('⏸️ [Restore] Pas de userId');
            return;
        }

        // Vérifier si déjà restauré dans cette session
        const sessionKey = `restored-${userId}`;
        const alreadyRestored = sessionStorage.getItem(sessionKey);

        if (alreadyRestored) {
            console.log('✋ [Restore] Déjà restauré pour cette session');
            return;
        }

        // ========================================
        // FONCTION DE RESTAURATION
        // ========================================

        const restaurerDonnees = async () => {
            console.log('🚀 [Restore] Début restauration pour:', userId);
            setIsRestoring(true);
            setRestoreError(null);

            try {
                // 1️⃣ Récupérer les données depuis Firestore via l'API
                console.log('📡 [Restore] Appel API /api/Sync/FromFirestore');

                const response = await fetch('/api/Sync/FromFirestore', {
                    method: 'POST',
                    credentials: 'include', // Envoyer le cookie Auth
                });

                console.log('📨 [Restore] Réponse reçue - status:', response.status);

                // Vérifier si la requête a réussi
                if (!response.ok) {
                    throw new Error(`Erreur API: ${response.status}`);
                }

                const result = await response.json();
                console.log('📄 [Restore] Données:', result);

                // Si pas de données, c'est OK (première connexion)
                if (!result.success || !result.storeData) {
                    console.log('ℹ️ [Restore] Pas de données sauvegardées (normal pour première connexion)');
                    sessionStorage.setItem(sessionKey, 'true');
                    setIsRestoring(false);
                    return;
                }

                // 2️⃣ Mettre à jour chaque store avec les données récupérées
                const data = result.storeData;
                console.log('💾 [Restore] Stores à restaurer:', Object.keys(data));

                // ProfileStore
                if (data.Profile) {
                    console.log('👤 [Restore] Restauration ProfileStore');
                    useProfileStore.setState(data.Profile);
                }

                // TokenStore
                if (data.Tokens) {
                    console.log('🪙 [Restore] Restauration TokenStore');
                    useTokenStore.setState(data.Tokens);
                }

                // CVBuildStore
                if (data.CVBuild) {
                    console.log('📄 [Restore] Restauration CVBuildStore');
                    useCVBuildStore.setState(data.CVBuild);
                }

                // DocumentStore
                if (data.Documents) {
                    console.log('📁 [Restore] Restauration DocumentStore');
                    useDocumentStore.setState(data.Documents);
                }

                // CustomJobStore
                if (data.CustomJobs) {
                    console.log('💼 [Restore] Restauration CustomJobStore');
                    useCustomJobStore.setState(data.CustomJobs);
                }

                // ApplicationDocumentStore
                if (data.ApplicationDocuments) {
                    console.log('📋 [Restore] Restauration ApplicationDocumentStore');
                    useApplicationDocumentStore.setState(data.ApplicationDocuments);
                }

                // 3️⃣ Marquer comme restauré pour cette session
                sessionStorage.setItem(sessionKey, 'true');
                console.log('✅ [Restore] Restauration terminée avec succès !');

            } catch (error) {
                // En cas d'erreur, l'afficher mais ne pas bloquer l'app
                console.error('❌ [Restore] Erreur:', error);
                setRestoreError(error as Error);
            } finally {
                // Toujours mettre isRestoring à false à la fin
                setIsRestoring(false);
                console.log('🏁 [Restore] Fin du processus');
            }
        };

        // ========================================
        // LANCEMENT DE LA RESTAURATION
        // ========================================

        // Petite attente de 500ms pour laisser la page se charger
        console.log('⏰ [Restore] Attente de 500ms avant de lancer');
        const timer = setTimeout(restaurerDonnees, 500);

        // Nettoyage si le composant est démonté
        return () => {
            console.log('🧹 [Restore] Nettoyage');
            clearTimeout(timer);
        };

    }, [userId, enabled]);

    // Retourner l'état pour afficher un loader si nécessaire
    return {
        isRestoring,      // true pendant la restauration
        restoreError,     // Error si problème
    };
}

