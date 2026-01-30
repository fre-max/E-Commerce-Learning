import { create } from "zustand";
import { persist } from "zustand/middleware";

/**
 * Type pour une offre d'emploi personnalisée créée par l'utilisateur
 */
export type CustomJob = {
    id: number;
    title: string;
    company: string;
    email?: string;
    location?: string;
    type?: string;
    salary?: string;
    description?: string;
    logo?: string;
    requiredDocuments: Array<{
        DocName: string;
        SizeMax?: string;
        Type?: string;
        FormatType?: string;
    }>;
    createdAt: string;
    updatedAt?: string;
    isCustom: true; // Marqueur pour différencier des offres de la plateforme

    // Champs optionnels pour compatibilité avec jobType
    remote?: string;
    deadline?: string;
    experience?: string;
    education?: string;
    skills?: string[];
    secteur?: string;
};

type CustomJobStore = {
    customJobs: CustomJob[];

    // Ajouter une nouvelle offre personnalisée
    addCustomJob: (job: Omit<CustomJob, 'id' | 'createdAt' | 'isCustom' | 'updatedAt'>) => number;

    // Mettre à jour une offre existante
    updateCustomJob: (id: number, job: Partial<Omit<CustomJob, 'id' | 'createdAt' | 'isCustom'>>) => void;

    // Supprimer une offre
    deleteCustomJob: (id: number) => void;

    // Récupérer une offre par ID
    getCustomJob: (id: number) => CustomJob | undefined;

    // Récupérer toutes les offres
    getAllCustomJobs: () => CustomJob[];

    // Réinitialiser le store
    reset: () => void;
};

export const useCustomJobStore = create<CustomJobStore>()(
    persist(
        (set, get) => ({
            customJobs: [],

            addCustomJob: (job) => {
                const newId = Date.now(); // ID basé sur timestamp
                const newJob: CustomJob = {
                    ...job,
                    id: newId,
                    createdAt: new Date().toISOString(),
                    isCustom: true,
                };

                set((state) => ({
                    customJobs: [...state.customJobs, newJob],
                }));

                console.log("✅ [CUSTOM-JOB] Offre créée:", newJob.title);
                return newId;
            },

            updateCustomJob: (id, updates) => {
                set((state) => ({
                    customJobs: state.customJobs.map((job) =>
                        job.id === id
                            ? { ...job, ...updates, updatedAt: new Date().toISOString() }
                            : job
                    ),
                }));

                console.log("✅ [CUSTOM-JOB] Offre mise à jour:", id);
            },

            deleteCustomJob: (id) => {
                set((state) => ({
                    customJobs: state.customJobs.filter((job) => job.id !== id),
                }));

                console.log("🗑️ [CUSTOM-JOB] Offre supprimée:", id);
            },

            getCustomJob: (id) => {
                return get().customJobs.find((job) => job.id === id);
            },

            getAllCustomJobs: () => {
                return get().customJobs;
            },

            reset: () => {
                set({ customJobs: [] });
                console.log("🔄 [CUSTOM-JOB] Store réinitialisé");
            },
        }),
        {
            name: "custom-jobs-storage", // Clé pour localStorage
            // Optionnel: ne persister que customJobs
            partialize: (state) => ({ customJobs: state.customJobs }),
        }
    )
);

/**
 * Hook pour obtenir une offre custom comme si c'était une offre normale
 * Utile pour l'intégration avec le système existant
 */
export const useCustomJobAsNormal = (id: number) => {
    const job = useCustomJobStore((state) => state.getCustomJob(id));

    if (!job) return null;

    // Convertir en format jobType pour compatibilité
    return {
        ...job,
        required: job.requiredDocuments,
        methode: 'Email',
        published: job.createdAt,
    };
};
