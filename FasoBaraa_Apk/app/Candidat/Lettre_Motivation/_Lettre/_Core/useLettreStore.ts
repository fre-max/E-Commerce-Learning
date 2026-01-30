import { create } from "zustand";
import { persist } from "zustand/middleware";
import { templates } from "./Constant_Home";

// Types pour les informations du destinataire
export type RecipientInfo = {
    nom: string;
    entreprise: string;
    email: string;
    telephone: string;
    adresse: string;
};

// Types pour le contenu de la lettre
export type LetterContent = {
    objet: string;
    salutation: string;
    introduction: string;
    motivation: string;
    competences: string;
    valeurAjoutee: string;
    conclusion: string;
    signature: string;
};

interface LettreState {
    // --- Onglets et filtres (UI) ---
    selectedFilter: string;
    setSelectedFilter: (filter: string) => void;

    // --- Modale Démo (UI) ---
    showVariableDemo: boolean;
    setShowVariableDemo: (show: boolean) => void;

    // --- Variables de démo (UI) ---
    demoVariables: {
        destinataire: string;
        entreprise: string;
        poste: string;
    };
    setDemoVariables: (variables: any) => void;

    // --- DONNÉES DE LA LETTRE (LOCALES - HORS PRÉ-CONFIG) ---
    // Ces données ne sont pas synchronisées avec Firestore
    Recipient_Info: RecipientInfo;
    Letter_Content: LetterContent;

    changeRecipientInfo: (info: Partial<RecipientInfo>) => void;
    changeLetterContent: (info: Partial<LetterContent>) => void;

    // Logique de filtrage
    getFilteredTemplates: () => any[];
}

export const useLettreStore = create<LettreState>()(
    persist(
        (set, get) => ({
            // UI State par défaut
            selectedFilter: "tous",
            showVariableDemo: false,
            demoVariables: {
                destinataire: "M. Sankara",
                entreprise: "TechBF Solutions",
                poste: "Développeur Full Stack",
            },

            // Données de la lettre par défaut
            Recipient_Info: {
                nom: "",
                entreprise: "",
                email: "",
                telephone: "",
                adresse: "",
            },
            Letter_Content: {
                objet: "",
                salutation: "",
                introduction: "",
                motivation: "",
                competences: "",
                valeurAjoutee: "",
                conclusion: "",
                signature: "",
            },

            // Actions UI
            setSelectedFilter: (filter) => set({ selectedFilter: filter }),
            setShowVariableDemo: (show) => set({ showVariableDemo: show }),
            setDemoVariables: (updates) => set((state) => ({
                demoVariables: { ...state.demoVariables, ...updates }
            })),

            // Actions de données
            // Met à jour partiellement les infos du destinataire
            changeRecipientInfo: (info) => set((state) => ({
                Recipient_Info: { ...state.Recipient_Info, ...info }
            })),

            // Met à jour partiellement le contenu de la lettre
            changeLetterContent: (info) => set((state) => ({
                Letter_Content: { ...state.Letter_Content, ...info }
            })),

            getFilteredTemplates: () => {
                const { selectedFilter } = get();
                return selectedFilter === "tous"
                    ? templates
                    : templates.filter((t) => t.category === selectedFilter);
            },
        }),
        {
            name: "lettre-motivation-local-storage",
            // On ne persiste que les données de la lettre, pas l'état UI volatil si on veut
            partialize: (state) => ({
                Recipient_Info: state.Recipient_Info,
                Letter_Content: state.Letter_Content
            }),
        }
    )
);
