import { db } from "@/lib/db";
import { syncFirestore } from "@/lib/zustand/Token/middleware/syncFirestore";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { defaultCategories } from "./Constant";

export type DocumentType = "PDF" | "DOCX" | "JPG" | "PNG";

export interface Document {
    id: string | number;
    name: string;
    type: DocumentType;
    size: string;
    date: string;
    verified: boolean;
    expiry?: string;
    category: string;
    templateId?: string;
    metadata?: Record<string, any>;
    url?: string;
    key?: string;
}

export interface Category {
    id: string;
    name: string;
    icon: string;
    count: number;
}

export interface Stats {
    label: string;
    value: string;
    subValue?: string;
    icon: any;
    color: string;
}

export interface DocumentState {
    userId: string;
    documents: Document[];
    categories: Category[];
    activeCategory: string;
    viewMode: "grid" | "list";
    searchQuery: string;
    selectedDocs: (string | number)[];
    storageLimit: number; // en MB

    // Actions
    initialize: (userId: string) => void;
    fetchFromFirestore: () => Promise<void>;
    setDocuments: (docs: Document[]) => void;
    addDocument: (doc: Document) => void;
    removeDocument: (id: string | number) => void;
    updateDocument: (id: string | number, updates: Partial<Document>) => void;
    setActiveCategory: (id: string) => void;
    setViewMode: (mode: "grid" | "list") => void;
    setSearchQuery: (query: string) => void;
    toggleDocumentSelection: (id: string | number) => void;
    selectAllDocuments: () => void;
    deselectAllDocuments: () => void;
    deleteSelectedDocuments: () => void;

    // Gestion du stockage
    getTotalStorageUsed: () => number; // retourne MB
    getRemainingStorage: () => number; // retourne MB
    canAddDocument: (fileSize: number) => boolean; // fileSize en octets
}

/**
 * Store Zustand pour la gestion des documents du candidat.
 * Inclut la persistance locale et la synchronisation avec Firestore.
 */
export const useDocumentStore = create<DocumentState>()(
    syncFirestore(
        persist(
            (set, get) => ({
                userId: "anon",
                documents: [],
                categories: defaultCategories,
                activeCategory: "identite",
                viewMode: "grid",
                searchQuery: "",
                selectedDocs: [],
                storageLimit: 10, // Limite de 10 MB par défaut

                initialize: (userId) => {
                    const currentUserId = get().userId;
                    if (currentUserId !== userId) {
                        set({ userId });
                        // L'appel à fetchFromFirestore sera géré par TanStack Query
                    }
                },

                fetchFromFirestore: async () => {
                    const userId = get().userId;
                    if (!userId || userId === 'anon') return;

                    try {
                        const response = await fetch('/api/Sync/FromFirestore', {
                            method: 'POST',
                            credentials: 'include',
                        });

                        if (!response.ok) return;

                        const result = await response.json();
                        if (result.success && result.storeData?.Documents) {
                            const docData = result.storeData.Documents;
                            set({
                                documents: docData.documents || [],
                                categories: docData.categories || defaultCategories,
                            });
                        }
                    } catch (error) {
                        console.error('❌ [Documents] Firestore error:', error);
                    }
                },

                setDocuments: (docs) => set({ documents: docs }),

                addDocument: (doc) => {
                    set((state) => {
                        // Met à jour le compteur de la catégorie
                        const updatedCategories = state.categories.map((cat) =>
                            cat.id === doc.category
                                ? { ...cat, count: cat.count + 1 }
                                : cat
                        );

                        return {
                            documents: [...state.documents, doc],
                            categories: updatedCategories
                        };
                    });
                },

                removeDocument: async (id) => {
                    const docToRemove = get().documents.find((d) => d.id === id);
                    if (!docToRemove) return;

                    // 1️⃣ Suppression de Backblaze B2 (Cloud)
                    if (docToRemove.key) {
                        try {
                            console.log(`☁️ [DocumentStore] Suppression B2: ${docToRemove.key}`);
                            await fetch('/api/Document', {
                                method: 'DELETE',
                                headers: { 'Content-Type': 'application/json' },
                                body: JSON.stringify({ key: docToRemove.key }),
                                credentials: 'include',
                            });
                        } catch (error) {
                            console.error("❌ [DocumentStore] Échec suppression B2:", error);
                        }
                    }

                    // 2️⃣ Suppression de IndexedDB (Local Blob)
                    try {
                        await db.documents.delete(id);
                        console.log(`🏠 [DocumentStore] Document ${id} supprimé de IndexedDB`);
                    } catch (error) {
                        console.error("❌ [DocumentStore] Échec suppression IndexedDB:", error);
                    }

                    set((state) => {
                        // Mise à jour du compteur de catégorie
                        const updatedCategories = state.categories.map((cat) =>
                            cat.id === docToRemove.category
                                ? { ...cat, count: Math.max(0, cat.count - 1) }
                                : cat
                        );

                        return {
                            documents: state.documents.filter((d) => d.id !== id),
                            categories: updatedCategories,
                            selectedDocs: state.selectedDocs.filter((docId) => docId !== id)
                        };
                    });
                },

                updateDocument: (id, updates) => {
                    set((state) => {
                        const oldDoc = state.documents.find(d => d.id === id);
                        if (!oldDoc) return state;

                        // Si la catégorie change, mettre à jour les compteurs
                        let updatedCategories = state.categories;
                        if (updates.category && updates.category !== oldDoc.category) {
                            updatedCategories = state.categories.map(cat => {
                                if (cat.id === oldDoc.category) return { ...cat, count: Math.max(0, cat.count - 1) };
                                if (cat.id === updates.category) return { ...cat, count: cat.count + 1 };
                                return cat;
                            });
                        }

                        return {
                            documents: state.documents.map((doc) =>
                                doc.id === id ? { ...doc, ...updates } : doc
                            ),
                            categories: updatedCategories
                        };
                    });
                },

                setActiveCategory: (id) => set({ activeCategory: id }),
                setViewMode: (mode) => set({ viewMode: mode }),
                setSearchQuery: (query) => set({ searchQuery: query }),

                toggleDocumentSelection: (id) => {
                    set((state) => {
                        const isSelected = state.selectedDocs.includes(id);
                        if (isSelected) {
                            return { selectedDocs: state.selectedDocs.filter((docId) => docId !== id) };
                        } else {
                            return { selectedDocs: [...state.selectedDocs, id] };
                        }
                    });
                },

                selectAllDocuments: () => {
                    set((state) => {
                        // Sélectionne uniquement les documents affichés
                        const filteredDocs = state.documents.filter(
                            (doc) => doc.category === state.activeCategory
                        );
                        return { selectedDocs: filteredDocs.map((d) => d.id) };
                    });
                },

                deselectAllDocuments: () => set({ selectedDocs: [] }),

                deleteSelectedDocuments: async () => {
                    const { selectedDocs, documents } = get();
                    if (selectedDocs.length === 0) return;

                    const docsToDelete = documents.filter(d => selectedDocs.includes(d.id));

                    // 1️⃣ Suppression Cloud (Backblaze)
                    for (const doc of docsToDelete) {
                        if (doc.key) {
                            try {
                                await fetch('/api/Document', {
                                    method: 'DELETE',
                                    headers: { 'Content-Type': 'application/json' },
                                    body: JSON.stringify({ key: doc.key }),
                                    credentials: 'include',
                                });
                            } catch (e) {
                                console.error(`❌ Erreur B2 pour ${doc.key}`, e);
                            }
                        }
                    }

                    // 2️⃣ Suppression IndexedDB
                    try {
                        await db.documents.bulkDelete(selectedDocs);
                        console.log(`🏠 [DocumentStore] ${selectedDocs.length} documents supprimés de IndexedDB`);
                    } catch (error) {
                        console.error("❌ [DocumentStore] Échec suppression bulk IndexedDB:", error);
                    }

                    set((state) => {
                        const remainingDocs = state.documents.filter(
                            (doc) => !selectedDocs.includes(doc.id)
                        );

                        // Recalcul des compteurs de catégories
                        const catCounts: Record<string, number> = {};
                        remainingDocs.forEach((doc) => {
                            catCounts[doc.category] = (catCounts[doc.category] || 0) + 1;
                        });

                        const updatedCategories = state.categories.map((cat) => ({
                            ...cat,
                            count: catCounts[cat.id] || 0
                        }));

                        return {
                            documents: remainingDocs,
                            categories: updatedCategories,
                            selectedDocs: []
                        };
                    });
                },

                getTotalStorageUsed: () => {
                    const { documents } = get();
                    return documents.reduce((total, doc) => {
                        // Extrait la valeur numérique de la chaîne "1.2 MB"
                        const sizeMatch = doc.size.match(/([0-9.]+)\s*MB/);
                        const sizeInMB = sizeMatch ? parseFloat(sizeMatch[1]) : 0;
                        return total + sizeInMB;
                    }, 0);
                },

                getRemainingStorage: () => {
                    const { storageLimit, getTotalStorageUsed } = get();
                    return Math.max(0, storageLimit - getTotalStorageUsed());
                },

                canAddDocument: (fileSizeInBytes) => {
                    const fileSizeInMB = fileSizeInBytes / (1024 * 1024);
                    const { getRemainingStorage } = get();
                    return fileSizeInMB <= getRemainingStorage();
                },
            }),
            {
                name: "document-storage",
                partialize: (state) => ({
                    userId: state.userId,
                    documents: state.documents,
                    categories: state.categories,
                    storageLimit: state.storageLimit,
                }),
            }
        ),
        'Documents'
    )
);
