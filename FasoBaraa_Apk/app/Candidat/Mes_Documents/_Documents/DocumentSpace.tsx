"use client";

import PDFPreview from "@/components/ui/PDFPreview";
import { db } from "@/lib/db";
import { AnimatePresence, motion } from "framer-motion";
import {
    Calendar,
    CheckCircle2,
    Download,
    Eye,
    FileIcon,
    FileText,
    Plus
} from "lucide-react";
import { useState } from "react";
import { toast } from "react-toastify";
import { DocumentActionsMenu } from "./DocumentActionsMenu";
import { useDocumentStore } from "./_Core/useDocumentStore";
import { useMutationDocuments } from "./_Core/useMutationDocuments";

interface DocumentSpaceProps {
    onUploadClick: () => void;
}

/**
 * Zone d'affichage des documents filtrés.
 */
export const DocumentSpace = ({ onUploadClick }: DocumentSpaceProps) => {
    const {
        documents,
        activeCategory,
        searchQuery,
        viewMode,
        toggleDocumentSelection,
        selectedDocs,
        removeDocument
    } = useDocumentStore();
    const mutation = useMutationDocuments();

    // État pour la prévisualisation
    const [previewDoc, setPreviewDoc] = useState<{ name: string; url: string } | null>(null);

    // Filtre local
    const filteredDocs = documents.filter(doc => {
        const matchesCategory = doc.category === activeCategory;
        const matchesSearch = doc.name.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    /**
     * Gère le téléchargement d'un document (Local ou Cloud)
     */
    const handleDownload = async (doc: any) => {
        try {
            console.log(`📥 [DocumentSpace] Téléchargement: ${doc.name}`);

            // 1. Tenter de récupérer depuis IndexedDB
            const localRecord = await db.documents.get(doc.id);
            let url = doc.url;
            let isLocal = false;

            if (localRecord && localRecord.file) {
                url = URL.createObjectURL(localRecord.file);
                isLocal = true;
                console.log("🏠 [DocumentSpace] Source: IndexedDB");
            } else {
                console.log("☁️ [DocumentSpace] Source: Cloud (B2)");
            }

            if (!url) {
                toast.error("URL du document introuvable");
                return;
            }

            // 2. Déclencher le téléchargement
            const link = document.createElement("a");
            link.href = url;
            link.download = doc.name;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);

            // 3. Libérer l'URL si locale
            if (isLocal) {
                setTimeout(() => URL.revokeObjectURL(url), 100);
            }
        } catch (error) {
            console.error("❌ Erreur téléchargement:", error);
            toast.error("Erreur lors du téléchargement");
        }
    };

    /**
     * Gère la prévisualisation via la Sheet
     */
    const handlePreview = async (doc: any) => {
        try {
            // Uniquement pour les PDF
            if (doc.type !== "PDF") {
                toast.info("La prévisualisation est disponible uniquement pour les fichiers PDF");
                return;
            }

            const localRecord = await db.documents.get(doc.id);
            let url = doc.url;

            if (localRecord && localRecord.file) {
                url = URL.createObjectURL(localRecord.file);
            }

            if (!url) {
                toast.error("Impossible de charger le document");
                return;
            }

            setPreviewDoc({ name: doc.name, url });
        } catch (error) {
            console.error("❌ Erreur preview:", error);
            toast.error("Erreur lors de la prévisualisation");
        }
    };

    if (filteredDocs.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center py-20 px-4 text-center">
                <div className="w-24 h-24 bg-slate-50 rounded-[2.5rem] flex items-center justify-center mb-6 group">
                    <FileText className="w-12 h-12 text-slate-200 group-hover:scale-110 group-hover:text-blue-200 transition-all duration-500" />
                </div>
                <h3 className="text-xl font-black text-slate-800 mb-2">
                    Aucun document trouvé
                </h3>
                <p className="text-slate-500 text-sm max-w-xs mx-auto mb-8 font-medium">
                    {searchQuery
                        ? `Aucun résultat pour "${searchQuery}". Essayez d'autres mots-clés.`
                        : "Cette catégorie est encore vide. Ajoutez vos documents dès maintenant."}
                </p>
                <button
                    onClick={onUploadClick}
                    className="flex items-center gap-2 px-8 py-4 bg-blue-600 text-white rounded-2xl font-bold hover:bg-blue-700 transition-all shadow-xl shadow-blue-500/20 active:scale-95"
                >
                    <Plus className="w-5 h-5" />
                    Ajouter mon premier document
                </button>
            </div>
        );
    }

    return (
        <div className="p-3 sm:p-6">
            <div className={
                viewMode === "grid"
                    ? "grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6"
                    : "flex flex-col gap-2 sm:gap-3"
            }>
                <AnimatePresence mode="popLayout">
                    {filteredDocs.map((doc, index) => (
                        <motion.div
                            key={doc.id}
                            layout
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            transition={{ duration: 0.2, delay: index * 0.05 }}
                            onClick={() => toggleDocumentSelection(doc.id)}
                            className={`group cursor-pointer relative transition-all duration-300 ${viewMode === "grid"
                                ? `bg-white rounded-xl sm:rounded-2xl border-2 p-4 sm:p-5 ${selectedDocs.includes(doc.id)
                                    ? "border-blue-600 ring-4 ring-blue-50"
                                    : "border-slate-100 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-500/5 hover:-translate-y-1"
                                }`
                                : `flex items-center justify-between p-3 sm:p-4 rounded-xl border-2 ${selectedDocs.includes(doc.id)
                                    ? "border-blue-600 bg-blue-50/50"
                                    : "border-slate-100 hover:border-blue-100 hover:bg-slate-50"
                                }`
                                }`}
                        >
                            {/* Checkbox badge */}
                            {selectedDocs.includes(doc.id) && (
                                <div className="absolute -top-2 -right-2 bg-blue-600 text-white rounded-full p-1 shadow-lg z-10 border-2 border-white">
                                    <CheckCircle2 className="w-3.5 h-3.5" />
                                </div>
                            )}

                            <div className={`flex items-center gap-3 sm:gap-4 ${viewMode === "list" ? "flex-1" : ""}`}>
                                <div className={`w-10 h-10 sm:w-14 sm:h-14 rounded-lg sm:rounded-2xl flex items-center justify-center shrink-0 transition-colors ${doc.type === "PDF" ? "bg-red-50 text-red-600" :
                                    doc.type === "DOCX" ? "bg-blue-50 text-blue-600" :
                                        "bg-amber-50 text-amber-600"
                                    }`}>
                                    <FileIcon className="w-5 h-5 sm:w-7 sm:h-7" />
                                </div>

                                <div className="min-w-0 pr-6 sm:pr-8">
                                    <h4 className="text-sm sm:text-base font-bold text-slate-900 truncate group-hover:text-blue-600 transition-colors leading-tight">
                                        {doc.name}
                                    </h4>
                                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 mt-1">
                                        <span className="text-[9px] sm:text-[10px] font-black text-slate-400 uppercase tracking-tighter bg-slate-100 px-1.5 py-0.5 rounded leading-none">
                                            {doc.type} · {doc.size}
                                        </span>
                                        {doc.verified && (
                                            <span className="flex items-center gap-1 text-[9px] sm:text-[10px] font-bold text-green-600 uppercase tracking-tighter">
                                                <CheckCircle2 className="w-2.5 h-2.5 sm:w-3 h-3" />
                                                Vérifié
                                            </span>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {viewMode === "grid" && (
                                <div className="mt-4 sm:mt-6 pt-3 sm:pt-4 border-t border-slate-50 flex items-center justify-between">
                                    <div className="flex items-center gap-1.5 text-slate-400 font-bold">
                                        <Calendar className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                                        <span className="text-[9px] sm:text-[10px] uppercase tracking-tighter">{doc.date}</span>
                                    </div>
                                    <div className="flex items-center gap-0.5 sm:gap-1">
                                        <button
                                            className="p-1.5 sm:p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors focus:shadow-none bg-transparent"
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                handleDownload(doc);
                                            }}
                                        >
                                            <Download className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                                        </button>

                                        <button
                                            className="p-1.5 sm:p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                handlePreview(doc);
                                            }}
                                        >
                                            <Eye className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                                        </button>

                                        <DocumentActionsMenu
                                            document={doc}
                                            onDelete={async (id) => {
                                                await removeDocument(id);
                                                mutation.mutate();
                                            }}
                                        />
                                    </div>
                                </div>
                            )}

                            {viewMode === "list" && (
                                <div className="flex items-center gap-1 sm:gap-3">
                                    <span className="hidden sm:block text-[10px] font-bold text-slate-400 uppercase tracking-tighter">{doc.date}</span>
                                    <button
                                        className="p-1.5 sm:p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors focus:shadow-none bg-transparent"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            handleDownload(doc);
                                        }}
                                    >
                                        <Download className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                                    </button>
                                    <button
                                        className="p-1.5 sm:p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            handlePreview(doc);
                                        }}
                                    >
                                        <Eye className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                                    </button>

                                    <DocumentActionsMenu
                                        document={doc}
                                        onDelete={async (id) => {
                                            await removeDocument(id);
                                            mutation.mutate();
                                        }}
                                    />
                                </div>
                            )}
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>

            {/* Modal de prévisualisation PDF */}
            {previewDoc && (
                <PDFPreview
                    isOpen={!!previewDoc}
                    onClose={() => setPreviewDoc(null)}
                    documentName={previewDoc.name}
                    documentUrl={previewDoc.url}
                />
            )}
        </div>
    );
};
