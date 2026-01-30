import { create } from "zustand";
import { CVTemplate, cvTemplates } from "./Constant";

/**
 * Interface pour l'état global de la page Mon_CV
 */
interface CVHomeState {
    // Filtre de catégorie sélectionné
    selectedFilter: string;
    setSelectedFilter: (filter: string) => void;

    // Template sélectionné pour utilisation
    selectedTemplate: CVTemplate | null;
    setSelectedTemplate: (template: CVTemplate | null) => void;

    // Contrôle de la modale de choix de type de CV
    selectedTemplateTypeModal: boolean;
    setSelectedTemplateTypeModal: (open: boolean) => void;

    // Template sélectionné pour l'aperçu
    previewTemplate: CVTemplate | null;
    setPreviewTemplate: (template: CVTemplate | null) => void;

    // Contrôle de la modale d'aperçu
    showPreviewModal: boolean;
    setShowPreviewModal: (open: boolean) => void;

    // Liste des templates filtrés
    getFilteredTemplates: () => CVTemplate[];

    // Actions combinées
    handleUseTemplate: (template: CVTemplate) => void;
    handlePreviewTemplate: (template: CVTemplate) => void;
}

/**
 * Store Zustand pour la page d'accueil des CV
 * Permet d'éviter le passage de props et les interfaces répétitives
 */
export const useCVHomeStore = create<CVHomeState>((set, get) => ({
    // Valeurs initiales
    selectedFilter: "tous",
    selectedTemplate: null,
    selectedTemplateTypeModal: false,
    previewTemplate: null,
    showPreviewModal: false,

    // Setters simples
    setSelectedFilter: (filter) => set({ selectedFilter: filter }),
    setSelectedTemplate: (template) => set({ selectedTemplate: template }),
    setSelectedTemplateTypeModal: (open) => set({ selectedTemplateTypeModal: open }),
    setPreviewTemplate: (template) => set({ previewTemplate: template }),
    setShowPreviewModal: (open) => set({ showPreviewModal: open }),

    // Logique métier
    getFilteredTemplates: () => {
        const { selectedFilter } = get();
        return selectedFilter === "tous"
            ? cvTemplates
            : cvTemplates.filter((t) => t.category === selectedFilter);
    },

    handleUseTemplate: (template) => {
        set({
            selectedTemplate: template,
            selectedTemplateTypeModal: true,
        });
    },

    handlePreviewTemplate: (template) => {
        set({
            previewTemplate: template,
            showPreviewModal: true,
        });
    },
}));
