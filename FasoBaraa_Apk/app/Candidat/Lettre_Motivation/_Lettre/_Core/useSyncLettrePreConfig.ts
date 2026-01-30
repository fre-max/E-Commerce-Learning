import { useProfileStore } from "@/app/Candidat/Mon_Profile/_profile/_Core/useProfileStore";
import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import {
    useLettre_PreConfig_General_Info,
    useLettrePreConfig_1,
    useLettrePreConfig_2,
    useLettrePreConfig_3
} from "./LettrePreConfigStore";

/**
 * Hook pour synchroniser tous les stores LettrePreConfig au montage.
 * Initialise les stores avec l'ID utilisateur et charge les données depuis Firestore.
 */
export function useSyncLettrePreConfig() {
    const { userId } = useProfileStore();

    const { initialize: init1, fetchFromFirestore: fetch1 } = useLettrePreConfig_1();
    const { initialize: init2, fetchFromFirestore: fetch2 } = useLettrePreConfig_2();
    const { initialize: init3, fetchFromFirestore: fetch3 } = useLettrePreConfig_3();
    const { initialize: initGeneral, fetchFromFirestore: fetchGeneral } = useLettre_PreConfig_General_Info();

    useEffect(() => {
        if (userId && userId !== 'anon') {
            init1(userId);
            init2(userId);
            init3(userId);
            initGeneral(userId);
        }
    }, [userId, init1, init2, init3, initGeneral]);

    // Query pour déclencher le fetch de tous les stores
    return useQuery({
        queryKey: ["syncLettrePreConfig", userId],
        queryFn: async () => {
            if (!userId || userId === 'anon') return null;

            await Promise.all([
                fetch1(),
                fetch2(),
                fetch3(),
                fetchGeneral(),
            ]);

            return true;
        },
        enabled: !!userId && userId !== 'anon',
        staleTime: Infinity, // On ne veut pas refresh auto, syncFirestore s'en occupe
    });
}
