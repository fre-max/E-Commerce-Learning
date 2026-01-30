"use client";
import { useProfileStore } from "@/lib/zustand/StoreContext";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useEmail_PreConfig_General_Info, useEmailPreConfig_1, useEmailPreConfig_2, useEmailPreConfig_3 } from "./EmailPreConfigStore";

/**
 * Hook de mutation pour forcer la sauvegarde des emails pré-configurés.
 */
export function useMutationEmailPreConfig() {
    const queryClient = useQueryClient();
    const { userId } = useProfileStore();

    const email1 = useEmailPreConfig_1.getState();
    const email2 = useEmailPreConfig_2.getState();
    const email3 = useEmailPreConfig_3.getState();
    const gen = useEmail_PreConfig_General_Info.getState();

    return useMutation({
        mutationFn: async () => {
            if (!userId) throw new Error("Utilisateur non connecté");

            const response = await fetch("/api/Sync/SaveStore", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    multiple: true,
                    stores: [
                        { documentId: "EmailPreConfig_1", data: email1 },
                        { documentId: "EmailPreConfig_2", data: email2 },
                        { documentId: "EmailPreConfig_3", data: email3 },
                        { documentId: "Email_PreConfig_General_Info", data: gen }
                    ]
                }),
            });

            if (!response.ok) throw new Error("Erreur lors de la sauvegarde batch");
            return response.json();
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["email-preconfig-sync", userId] });
        }
    });
}
