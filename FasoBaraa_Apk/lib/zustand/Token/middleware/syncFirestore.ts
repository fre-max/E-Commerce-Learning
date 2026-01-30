/**
 * Middleware pour synchroniser automatiquement un store Zustand avec Firestore
 * 
 * Ce middleware :
 * 1. Écoute les changements du store
 * 2. Debounce de 10 secondes
 * 3. Sauvegarde automatiquement dans Firestore
 * 
 * Utilisation :
 * const useMonStore = create(
 *   syncFirestore(
 *     persist(
 *       (set, get) => ({ ...état... }),
 *       { name: 'mon-store-storage' }
 *     ),
 *     'MonStore' // Nom du store dans Firestore
 *   )
 * );
 */

import debounce from 'lodash.debounce';
import { StateCreator, StoreMutatorIdentifier } from 'zustand';

type SyncFirestore = <
    T,
    Mps extends [StoreMutatorIdentifier, unknown][] = [],
    Mcs extends [StoreMutatorIdentifier, unknown][] = []
>(
    config: StateCreator<T, Mps, Mcs>,
    storeName: string
) => StateCreator<T, Mps, Mcs>;

type SyncFirestoreImpl = <T>(
    config: StateCreator<T, [], []>,
    storeName: string
) => StateCreator<T, [], []>;

const syncFirestoreImpl: SyncFirestoreImpl = (config, storeName) => (set, get, api) => {
    // 1️⃣ Créer le store normalement avec la config fournie
    const storeConfig = config(set, get, api);

    // 2️⃣ Fonction de sauvegarde dans Firestore avec debounce
    const saveToFirestore = debounce(async () => {
        const state = get();

        // Récupérer le userId (supposé être dans le state)
        const userId = (state as any).userId;

        // Si pas d'utilisateur ou utilisateur anonyme, skip
        if (!userId || userId === 'anon') {
            console.log(`⏸️ [${storeName}] Pas de userId valide, skip sync`);
            return;
        }

        console.log(`💾 [${storeName}] Début sauvegarde Firestore...`);

        try {
            // Appel API pour sauvegarder CE store uniquement
            const response = await fetch('/api/Sync/SaveStore', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    storeName,
                    data: state,
                }),
                credentials: 'include',
            });

            if (response.ok) {
                console.log(`✅ [${storeName}] Sauvegarde réussie`);
            } else {
                console.error(`❌ [${storeName}] Erreur sauvegarde: ${response.status}`);
            }
        } catch (error) {
            console.error(`❌ [${storeName}] Erreur réseau:`, error);
        }
    }, 1000); // Debounce de 1 secondes

    // 3️⃣ S'abonner aux changements du store
    api.subscribe((state) => {
        console.log(`🔄 [${storeName}] Changement détecté, debounce 10s...`);
        saveToFirestore();
    });

    // 4️⃣ Sauvegarder avant fermeture de la page
    if (typeof window !== 'undefined') {
        const handleBeforeUnload = () => {
            // Annuler le debounce et sauvegarder immédiatement
            saveToFirestore.cancel();

            const state = get();
            const userId = (state as any).userId;

            if (userId && userId !== 'anon') {
                console.log(`📤 [${storeName}] Sauvegarde finale (beforeunload)`);

                // Utiliser sendBeacon pour garantir l'envoi
                navigator.sendBeacon(
                    '/api/Sync/SaveStore',
                    JSON.stringify({ storeName, data: state })
                );
            }
        };

        window.addEventListener('beforeunload', handleBeforeUnload);
    }

    return storeConfig;
};

export const syncFirestore = syncFirestoreImpl as SyncFirestore;
