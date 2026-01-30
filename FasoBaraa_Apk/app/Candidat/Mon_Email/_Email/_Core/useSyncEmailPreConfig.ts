"use client";
import { useProfileStore } from "@/lib/zustand/StoreContext";
import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import { useEmail_PreConfig_General_Info, useEmailPreConfig_1, useEmailPreConfig_2, useEmailPreConfig_3 } from "./EmailPreConfigStore";

/**
 * Hook de synchronisation globale pour les emails pré-configurés.
 * Initialise les stores avec l'ID utilisateur et charge les données depuis Firestore.
 */
export function useSyncEmailPreConfig() {
    const { userId } = useProfileStore();

    const { initialize: init1, fetchFromFirestore: fetch1 } = useEmailPreConfig_1();
    const { initialize: init2, fetchFromFirestore: fetch2 } = useEmailPreConfig_2();
    const { initialize: init3, fetchFromFirestore: fetch3 } = useEmailPreConfig_3();
    const { initialize: initGen, fetchFromFirestore: fetchGen } = useEmail_PreConfig_General_Info();

    // 1. Initialisation des stores avec le userId
    useEffect(() => {
        if (userId) {
            init1(userId);
            init2(userId);
            init3(userId);
            initGen(userId);
        }
    }, [userId, init1, init2, init3, initGen]);

    // 2. Fetch des données via TanStack Query
    return useQuery({
        queryKey: ["email-preconfig-sync", userId],
        queryFn: async () => {
            if (!userId) return null;

            console.log("📡 [SyncEmail] Démarrage du chargement Firestore...");

            // On lance tous les fetchs en parallèle
            await Promise.all([
                fetch1(),
                fetch2(),
                fetch3(),
                fetchGen()
            ]);

            console.log("✅ [SyncEmail] Chargement terminé.");
            return true;
        },
        enabled: !!userId,
        staleTime: Infinity, // On ne recharge pas sauf si on force
        gcTime: Infinity,
    });
}
