import { useProfileStore } from "@/app/Candidat/Mon_Profile/_profile/_Core/useProfileStore";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import {
    useLettre_PreConfig_General_Info,
    useLettrePreConfig_1,
    useLettrePreConfig_2,
    useLettrePreConfig_3
} from "./LettrePreConfigStore";

/**
 * Hook pour forcer la sauvegarde de tous les stores LettrePreConfig vers Firestore.
 */
export function useMutationLettrePreConfig() {
    const queryClient = useQueryClient();
    const { userId } = useProfileStore();

    const lettre1 = useLettrePreConfig_1.getState();
    const lettre2 = useLettrePreConfig_2.getState();
    const lettre3 = useLettrePreConfig_3.getState();
    const general = useLettre_PreConfig_General_Info.getState();

    return useMutation({
        mutationFn: async () => {
            if (!userId || userId === 'anon') throw new Error("Utilisateur non connecté");

            const response = await fetch('/api/Sync/SaveStore', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    multiple: true,
                    stores: [
                        { name: 'LettrePreConfig_1', data: lettre1 },
                        { name: 'LettrePreConfig_2', data: lettre2 },
                        { name: 'LettrePreConfig_3', data: lettre3 },
                        { name: 'Lettre_PreConfig_General_Info', data: general },
                    ],
                    userId
                }),
            });

            if (!response.ok) throw new Error("Erreur lors de la sauvegarde Firestore");
            return await response.json();
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["syncLettrePreConfig"] });
            toast.success("Configurations de lettres sauvegardées !");
        },
        onError: (error) => {
            console.error("❌ Save error:", error);
            toast.error("Erreur lors de la sauvegarde des configurations");
        }
    });
}
