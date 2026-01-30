"use client";

import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import { useProfileStore } from "./useProfileStore";

/**
 * Hook de synchronisation du profil utilisant TanStack Query.
 * Permet de récupérer les données depuis Firestore et de les injecter dans le store Zustand.
 */
export const useSyncProfile = () => {
    const { userId, fetchFromFirestore } = useProfileStore();

    const query = useQuery({
        queryKey: ["profile", userId],
        queryFn: async () => {
            console.log("📡 [TanStack Query] Récupération du profil...");

            const response = await fetch('/api/Sync/FromFirestore', {
                method: 'POST',
                credentials: 'include',
            });

            if (!response.ok) {
                throw new Error(`Erreur lors de la récupération: ${response.status}`);
            }

            const result = await response.json();

            if (!result.success) {
                throw new Error(result.message || "Erreur inconnue");
            }

            return result.storeData?.Profile || null;
        },
        enabled: !!userId && userId !== "anon",
        staleTime: 1000 * 60 * 5, // 5 minutes
        retry: 2,
    });

    // Synchroniser avec le store Zustand quand les données arrivent
    useEffect(() => {
        if (query.data) {
            console.log("✅ [TanStack Query] Synchronisation du store Zustand réussie");

            // On peut utiliser fetchFromFirestore existant ou faire un 'set' direct
            // Pour respecter la logique actuelle, on laisse fetchFromFirestore gérer la mise à jour
            // Mais ici on a déjà les données, donc on pourrait optimiser.
            // Pour l'instant, appelons fetchFromFirestore ou mettons à jour manuellement si besoin.

            const profileData = query.data;
            useProfileStore.setState({
                UserPersonal_Info: profileData.UserPersonal_Info || {},
                UserEtude: profileData.UserEtude || [],
                UserExperience: profileData.UserExperience || [],
                UserFormation: profileData.UserFormation || [],
                UserProjets: profileData.UserProjets || [],
                UserSkills: profileData.UserSkills || [],
                UserLangues: profileData.UserLangues || [],
                UserCentresInteret: profileData.UserCentresInteret || [],
                UserSkillsTech: profileData.UserSkillsTech || [],
                SavedJobs: profileData.SavedJobs || [],
            });
        }
    }, [query.data]);

    return query;
};
