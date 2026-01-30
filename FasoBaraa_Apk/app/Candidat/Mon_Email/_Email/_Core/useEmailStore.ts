import { create } from "zustand";
import { templates } from "./Constant";

/**
 * Interface pour l'état d'un template
 */
interface EmailTemplate {
    id: number;
    title: string;
    category: string;
    tone: string;
    sector: string;
    description: string;
    uses: number;
    rating: number;
    new: boolean;
    popular: boolean;
    premium: boolean;
    thumbnail: string;
    preview: string;
}

/**
 * Interface pour l'état global du module Mon_Email
 */
interface EmailState {
    // Onglet actif (templates / myemails / drafts)
    activeTab: "templates" | "myemails" | "drafts";
    setActiveTab: (tab: "templates" | "myemails" | "drafts") => void;

    // Mode d'affichage (grille / liste)
    viewMode: "grid" | "list";
    setViewMode: (mode: "grid" | "list") => void;

    // Recherche et filtrage
    searchQuery: string;
    setSearchQuery: (query: string) => void;
    selectedCategory: string;
    setSelectedCategory: (category: string) => void;

    // Template sélectionné pour l'aperçu ou l'édition
    selectedTemplate: EmailTemplate | null;
    setSelectedTemplate: (template: EmailTemplate | null) => void;
    showEditor: boolean;
    setShowEditor: (show: boolean) => void;

    // Prévisualisation (desktop / mobile)
    previewMode: "desktop" | "mobile";
    setPreviewMode: (mode: "desktop" | "mobile") => void;

    // Onglet actif dans l'éditeur
    editorTab: "content" | "style" | "settings";
    setEditorTab: (tab: "content" | "style" | "settings") => void;

    // Favoris
    favoriteTemplates: number[];
    toggleFavorite: (templateId: number) => void;

    // Méthodes de filtrage
    getFilteredTemplates: () => EmailTemplate[];
}

/**
 * Store Zustand pour centraliser la logique de "Mon_Email"
 */
export const useEmailStore = create<EmailState>((set, get) => ({
    // Valeurs initiales
    activeTab: "templates",
    viewMode: "grid",
    searchQuery: "",
    selectedCategory: "all",
    selectedTemplate: null,
    showEditor: false,
    previewMode: "desktop",
    editorTab: "content",
    favoriteTemplates: [],

    // Actions
    setActiveTab: (activeTab) => set({ activeTab }),
    setViewMode: (viewMode) => set({ viewMode }),
    setSearchQuery: (searchQuery) => set({ searchQuery }),
    setSelectedCategory: (selectedCategory) => set({ selectedCategory }),
    setSelectedTemplate: (selectedTemplate) => set({ selectedTemplate }),
    setShowEditor: (showEditor) => set({ showEditor }),
    setPreviewMode: (previewMode) => set({ previewMode }),
    setEditorTab: (editorTab) => set({ editorTab }),

    toggleFavorite: (templateId) => {
        const { favoriteTemplates } = get();
        const newFavorites = favoriteTemplates.includes(templateId)
            ? favoriteTemplates.filter((id) => id !== templateId)
            : [...favoriteTemplates, templateId];
        set({ favoriteTemplates: newFavorites });
    },

    getFilteredTemplates: () => {
        const { searchQuery, selectedCategory } = get();
        return (templates as EmailTemplate[]).filter((template) => {
            const matchesSearch =
                template.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                template.description.toLowerCase().includes(searchQuery.toLowerCase());
            const matchesCategory =
                selectedCategory === "all" || template.category === selectedCategory;
            return matchesSearch && matchesCategory;
        });
    },
}));
