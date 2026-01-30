"use client";

import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import { defaultCategories } from "./Constant";
import { useDocumentStore } from "./useDocumentStore";

/**
 * Hook de synchronisation des documents utilisant TanStack Query.
 */
export const useSyncDocuments = () => {
    const { userId } = useDocumentStore();

    const query = useQuery({
        queryKey: ["documents", userId],
        queryFn: async () => {
            console.log("📡 [TanStack Query] Récupération des documents...");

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

            return result.storeData?.Documents || null;
        },
        enabled: !!userId && userId !== "anon",
        staleTime: 1000 * 60 * 5, // 5 minutes
        retry: 2,
    });

    // Synchroniser avec le store Zustand quand les données arrivent
    useEffect(() => {
        if (query.data) {
            console.log("✅ [TanStack Query] Synchronisation du store Documents réussie");

            const docData = query.data;
            useDocumentStore.setState({
                documents: docData.documents || [],
                categories: docData.categories || defaultCategories,
            });
        }
    }, [query.data]);

    return query;
};
