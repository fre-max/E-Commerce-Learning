"use client";

import { LayoutGrid, List, Plus, Search, Trash2, X } from "lucide-react";
import { useDocumentStore } from "./_Core/useDocumentStore";
import { useMutationDocuments } from "./_Core/useMutationDocuments";

interface SearchBarProps {
    onUploadClick: () => void;
}

/**
 * Barre de recherche et filtres pour la liste des documents.
 */
export const SearchBar = ({ onUploadClick }: SearchBarProps) => {
    const {
        searchQuery,
        setSearchQuery,
        viewMode,
        setViewMode,
        selectedDocs,
        deleteSelectedDocuments,
        deselectAllDocuments
    } = useDocumentStore();
    const mutation = useMutationDocuments();

    return (
        <div className="p-3 sm:p-4 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-3 sm:gap-4 bg-slate-50/50 rounded-t-2xl">
            {/* Barre de recherche */}
            <div className="relative w-full md:flex-1 md:max-w-md">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Rechercher..."
                    className="w-full pl-11 pr-4 py-2 sm:py-2.5 bg-white border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all placeholder:text-slate-400 font-medium"
                />
            </div>

            <div className="flex items-center justify-between md:justify-end gap-2 sm:gap-3 w-full md:w-auto">
                {/* Actions groupées (affichées uniquement si sélection) */}
                {selectedDocs.length > 0 ? (
                    <div className="flex items-center gap-1 sm:gap-2 pr-2 sm:pr-3 border-r border-slate-200 mr-0 sm:mr-1 animate-in slide-in-from-right-4">
                        <span className="text-[10px] sm:text-xs font-bold text-slate-500 bg-slate-100 px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-lg whitespace-nowrap">
                            {selectedDocs.length} sel.
                        </span>
                        <button
                            onClick={async () => {
                                await deleteSelectedDocuments();
                                mutation.mutate();
                            }}
                            className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                            title="Supprimer la sélection"
                        >
                            <Trash2 className="w-4 h-4" />
                        </button>
                        <button
                            onClick={deselectAllDocuments}
                            className="p-1.5 text-slate-400 hover:bg-slate-100 rounded-lg transition-colors"
                            title="Annuler la sélection"
                        >
                            <X className="w-4 h-4" />
                        </button>
                    </div>
                ) : <div className="md:hidden" />}

                {/* Sélecteur de vue et bouton ajouter */}
                <div className="flex bg-white rounded-xl p-0.5 sm:p-1 border border-slate-200 shadow-sm items-center gap-0.5 sm:gap-1">
                    <button
                        onClick={() => setViewMode("grid")}
                        className={`p-1.5 sm:p-2 rounded-lg transition-all ${viewMode === "grid"
                            ? "bg-blue-600 text-white shadow-md shadow-blue-500/20"
                            : "text-slate-400 hover:text-slate-600"
                            }`}
                    >
                        <LayoutGrid className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    </button>
                    <button
                        onClick={() => setViewMode("list")}
                        className={`p-1.5 sm:p-2 rounded-lg transition-all ${viewMode === "list"
                            ? "bg-blue-600 text-white shadow-md shadow-blue-500/20"
                            : "text-slate-400 hover:text-slate-600"
                            }`}
                    >
                        <List className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    </button>

                    <div className="w-px h-4 bg-slate-200 mx-0.5" />

                    <button
                        onClick={onUploadClick}
                        className="flex items-center gap-1.5 px-2.5 py-1.5 bg-blue-600 text-white rounded-lg font-bold hover:bg-blue-700 transition-all shadow-md shadow-blue-500/10 active:scale-95 text-[10px] sm:text-xs"
                    >
                        <Plus className="w-3.5 h-3.5" />
                        <span className="hidden xs:inline">Ajouter</span>
                    </button>
                </div>
            </div>
        </div>
    );
};
