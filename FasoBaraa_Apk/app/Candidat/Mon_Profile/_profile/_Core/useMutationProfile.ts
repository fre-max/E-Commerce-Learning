"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { useProfileStore } from "./useProfileStore";

/**
 * Hook de mutation pour sauvegarder les données du profil dans Firestore.
 * Utilise TanStack Mutation pour offrir des états de chargement (isPending).
 */
export const useMutationProfile = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async () => {
            const state = useProfileStore.getState();

            // On prépare les données à envoyer
            // On exclut les fonctions et on garde les données du profil
            const dataToSave = {
                UserPersonal_Info: state.UserPersonal_Info,
                UserEtude: state.UserEtude,
                UserExperience: state.UserExperience,
                UserFormation: state.UserFormation,
                UserProjets: state.UserProjets,
                UserSkills: state.UserSkills,
                UserLangues: state.UserLangues,
                UserCentresInteret: state.UserCentresInteret,
                UserSkillsTech: state.UserSkillsTech,
                SavedJobs: state.SavedJobs,
            };

            console.log("💾 [TanStack Mutation] Sauvegarde du profil...");

            const response = await fetch('/api/Sync/SaveStore', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    storeName: 'Profile',
                    data: dataToSave,
                }),
                credentials: 'include',
            });

            if (!response.ok) {
                throw new Error(`Erreur sauvegarde: ${response.status}`);
            }

            return await response.json();
        },
        onSuccess: () => {
            console.log("✅ [TanStack Mutation] Sauvegarde réussie");
            // Invalider le cache pour forcer une synchronisation si nécessaire
            queryClient.invalidateQueries({ queryKey: ["profile"] });
            toast.success("Profil synchronisé avec succès !");
        },
        onError: (error) => {
            console.error("❌ [TanStack Mutation] Échec de la sauvegarde:", error);
            toast.error("Erreur lors de la synchronisation avec le serveur.");
        }
    });
};
