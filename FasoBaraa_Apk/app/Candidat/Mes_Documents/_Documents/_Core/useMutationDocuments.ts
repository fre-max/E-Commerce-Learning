"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { useDocumentStore } from "./useDocumentStore";

/**
 * Hook de mutation pour sauvegarder les documents dans Firestore.
 */
export const useMutationDocuments = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async () => {
            const state = useDocumentStore.getState();

            // On prépare les données à envoyer
            const dataToSave = {
                documents: state.documents,
                categories: state.categories,
            };

            console.log("💾 [TanStack Mutation] Sauvegarde des documents...");

            const response = await fetch('/api/Sync/SaveStore', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    storeName: 'Documents',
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
            console.log("✅ [TanStack Mutation] Sauvegarde Documents réussie");
            queryClient.invalidateQueries({ queryKey: ["documents"] });
            toast.success("Documents synchronisés avec succès !");
        },
        onError: (error) => {
            console.error("❌ [TanStack Mutation] Échec sauvegarde Documents:", error);
            toast.error("Erreur de synchronisation des documents.");
        }
    });
};
