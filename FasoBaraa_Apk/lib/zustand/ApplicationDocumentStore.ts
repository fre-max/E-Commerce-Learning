import { create } from "zustand";
import { persist } from "zustand/middleware";
import { db } from "../db";

export interface ApplicationDocument {
    id: string; // Format: "jobId_documentType"
    jobId: number;
    documentType: string; // "cv", "lettre", "autre"
    fileName: string;
    fileSize: string;
    uploadedAt: string;
    url?: string;
}

export interface ApplicationDocumentState {
    // Metadata des documents par jobId
    applicationDocuments: Record<number, ApplicationDocument[]>; // jobId -> documents[]

    // Actions
    addApplicationDocument: (doc: ApplicationDocument, file: File) => Promise<void>;
    removeApplicationDocument: (jobId: number, documentType: string) => Promise<void>;
    getApplicationDocuments: (jobId: number) => ApplicationDocument[];
    getApplicationDocumentFile: (jobId: number, documentType: string) => Promise<File | null>;
    clearApplicationDocuments: (jobId: number) => Promise<void>;
}

export const useApplicationDocumentStore = create<ApplicationDocumentState>()(
    persist(
        (set, get) => ({
            applicationDocuments: {},

            addApplicationDocument: async (doc, file) => {
                try {
                    // Save file to IndexedDB
                    await db.applicationDocuments.put({
                        id: doc.id,
                        jobId: doc.jobId,
                        documentType: doc.documentType,
                        file: file,
                        fileName: doc.fileName,
                        uploadedAt: new Date(),
                    });

                    // Update metadata in Zustand
                    set((state) => {
                        const jobDocs = state.applicationDocuments[doc.jobId] || [];
                        // Remove existing doc of same type if any
                        const filteredDocs = jobDocs.filter(d => d.documentType !== doc.documentType);

                        return {
                            applicationDocuments: {
                                ...state.applicationDocuments,
                                [doc.jobId]: [...filteredDocs, doc]
                            }
                        };
                    });
                } catch (error) {
                    console.error("Failed to add application document:", error);
                    throw error;
                }
            },

            removeApplicationDocument: async (jobId, documentType) => {
                const docId = `${jobId}_${documentType}`;

                try {
                    // Delete from IndexedDB
                    await db.applicationDocuments.delete(docId);

                    // Update metadata
                    set((state) => {
                        const jobDocs = state.applicationDocuments[jobId] || [];
                        const filteredDocs = jobDocs.filter(d => d.documentType !== documentType);

                        return {
                            applicationDocuments: {
                                ...state.applicationDocuments,
                                [jobId]: filteredDocs
                            }
                        };
                    });
                } catch (error) {
                    console.error("Failed to remove application document:", error);
                    throw error;
                }
            },

            getApplicationDocuments: (jobId) => {
                const { applicationDocuments } = get();
                return applicationDocuments[jobId] || [];
            },

            getApplicationDocumentFile: async (jobId, documentType) => {
                const docId = `${jobId}_${documentType}`;

                try {
                    const record = await db.applicationDocuments.get(docId);
                    if (!record || !record.file) return null;

                    // Convert Blob to File
                    const file = new File([record.file], record.fileName, {
                        type: record.file.type || 'application/pdf',
                    });

                    return file;
                } catch (error) {
                    console.error("Failed to get application document file:", error);
                    return null;
                }
            },

            clearApplicationDocuments: async (jobId) => {
                try {
                    // Get all docs for this job
                    const docs = get().getApplicationDocuments(jobId);

                    // Delete from IndexedDB
                    const docIds = docs.map(d => d.id);
                    await db.applicationDocuments.bulkDelete(docIds);

                    // Update metadata
                    set((state) => {
                        const newDocs = { ...state.applicationDocuments };
                        delete newDocs[jobId];
                        return { applicationDocuments: newDocs };
                    });
                } catch (error) {
                    console.error("Failed to clear application documents:", error);
                    throw error;
                }
            },
        }),
        {
            name: "application-document-storage",
            // Only persist metadata, not the files
            partialize: (state) => ({ applicationDocuments: state.applicationDocuments }),
        }
    )
);
