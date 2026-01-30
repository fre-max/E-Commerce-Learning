"use client";

import { useCVPreConfig_1, useCVPreConfig_2, useCVPreConfig_3, useCV_PreConfig_General_Info } from "@/lib/zustand/CV/CVPréConfigStore";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";

/**
 * Hook de mutation pour sauvegarder explicitement les données CV dans Firestore.
 */
export const useMutationCVPreConfig = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async () => {
            const dataToSave = {
                CVPrConfig_1: useCVPreConfig_1.getState(),
                CVPrConfig_2: useCVPreConfig_2.getState(),
                CVPrConfig_3: useCVPreConfig_3.getState(),
                CV_PreConfig_General_Info: useCV_PreConfig_General_Info.getState(),
            };

            // Filtrer les fonctions avant l'envoi
            const cleanData = JSON.parse(JSON.stringify(dataToSave));

            console.log("💾 [TanStack Mutation] Sauvegarde des CVs...");

            const response = await fetch('/api/Sync/SaveStore', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    storeName: 'CV_PreConfig_All', // On peut envoyer un pack si l'API le permet, ou séparer
                    data: cleanData,
                    multiple: true // Drapeau pour indiquer plusieurs stores
                }),
                credentials: 'include',
            });

            if (!response.ok) {
                throw new Error(`Erreur sauvegarde: ${response.status}`);
            }

            return await response.json();
        },
        onSuccess: () => {
            console.log("✅ [TanStack Mutation] Sauvegarde CV réussie");
            queryClient.invalidateQueries({ queryKey: ["cv_preconfig"] });
            toast.success("CVs synchronisés avec succès !");
        },
        onError: (error) => {
            console.error("❌ [TanStack Mutation] Échec sauvegarde CV:", error);
            toast.error("Erreur de synchronisation des CVs.");
        }
    });
};
