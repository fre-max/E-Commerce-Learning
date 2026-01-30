"use client";

import { useProfileStore } from "@/app/Candidat/Mon_Profile/_profile/_Core/useProfileStore";
import { useCVPreConfig_1, useCVPreConfig_2, useCVPreConfig_3, useCV_PreConfig_General_Info } from "@/lib/zustand/CV/CVPréConfigStore";
import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";

/**
 * Hook de synchronisation des CVs pré-configurés utilisant TanStack Query.
 * Coordonne le chargement des 4 stores liés au CV.
 */
export const useSyncCVPreConfig = () => {
    const { userId } = useProfileStore();

    const query = useQuery({
        queryKey: ["cv_preconfig", userId],
        queryFn: async () => {
            console.log("📡 [TanStack Query] Récupération des données CV Pré-configuré...");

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

            return result.storeData || {};
        },
        enabled: !!userId && userId !== "anon",
        staleTime: 1000 * 60 * 10, // 10 minutes
    });

    // Synchronisation avec les stores Zustand
    useEffect(() => {
        if (query.data && userId) {
            console.log("✅ [TanStack Query] Synchronisation des stores CV réussie");
            const data = query.data;

            if (data.CVPrConfig_1) {
                const d = data.CVPrConfig_1;
                useCVPreConfig_1.setState({
                    ...d,
                    CVInfo: d.CVInfo || (d as any).CV1Info,
                    userId
                });
            }
            if (data.CVPrConfig_2) {
                const d = data.CVPrConfig_2;
                useCVPreConfig_2.setState({
                    ...d,
                    CVInfo: d.CVInfo || (d as any).CV2Info,
                    userId
                });
            }
            if (data.CVPrConfig_3) {
                const d = data.CVPrConfig_3;
                useCVPreConfig_3.setState({
                    ...d,
                    CVInfo: d.CVInfo || (d as any).CV3Info,
                    userId
                });
            }
            if (data.CV_PreConfig_General_Info) {
                useCV_PreConfig_General_Info.setState({
                    GeneralInfo: data.CV_PreConfig_General_Info.GeneralInfo,
                    userId
                });
            }
        }
    }, [query.data, userId]);

    // Initialisation des userId dans les stores dès que disponible
    useEffect(() => {
        if (userId) {
            useCVPreConfig_1.getState().initialize(userId);
            useCVPreConfig_2.getState().initialize(userId);
            useCVPreConfig_3.getState().initialize(userId);
            useCV_PreConfig_General_Info.getState().initialize(userId);
        }
    }, [userId]);

    return query;
};
