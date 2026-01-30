import { jobType } from '@/app/Offres/_Offres/Type';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { ApplicationDocument as AppDocument } from './ApplicationDocumentStore';


interface ApplicationState {
    jobId: string | null;
    selectedCV: AppDocument | File | null;
    selectedCoverLetter: AppDocument | File | null;
    additionalDocuments: Record<string, File>; // Map required doc name to file
    selectedCVtypeBuild: "Complete" | "Pré-Configuré" | "None";
    emailTemplate: 'classic' | 'modern';
    emailContent: string;
    recipientEmail: string;
    emailSubject: string;
    carouselselectedTemplate: number;
    lastUsedTemplate: string | null; // Store template name for persistence
    OffreModalState: boolean;
    OffrejobOpen: jobType | null;
    CVModal: boolean;
    // Updated for Story 7.2
    selectedTemplate: number;
    setSelectedTemplate: (template: number) => void;

    // Actions
    setCVModal: (modal: boolean) => void;
    setJobId: (id: string) => void;
    setOffreModalState: (modal: boolean) => void;
    selectCV: (doc: AppDocument | File | null) => void;
    selectCoverLetter: (doc: AppDocument | File | null) => void;
    addDocument: (docName: string, file: File) => void;
    removeDocument: (docName: string) => void;
    setEmailTemplate: (template: 'classic' | 'modern') => void;
    setSelectedCVtypeBuild: (template: "Complete" | "Pré-Configuré" | "None") => void;
    updateEmailContent: (content: string) => void;
    setRecipientEmail: (email: string) => void;
    setEmailSubject: (subject: string) => void;
    resetApplication: () => void;
    setCarouselselectedTemplate: (template: number) => void;
    setLastUsedTemplate: (templateName: string) => void;
    setOffrejobOpen: (job: jobType | null) => void;
}

export const useApplicationStore = create<ApplicationState>()(
    persist(
        (set) => ({
            jobId: null,
            selectedCV: null,
            selectedCoverLetter: null,
            additionalDocuments: {},
            emailTemplate: 'modern',
            emailContent: '',
            recipientEmail: '',
            emailSubject: '',
            selectedCVtypeBuild: "None",
            selectedPreConfigTemplate: 0,
            carouselselectedTemplate: 0,
            lastUsedTemplate: null,
            OffreModalState: false,
            OffrejobOpen: null,
            CVModal: false,
            selectedTemplate: 0,
            setSelectedTemplate: (template) => set({ selectedTemplate: template }),
            setCVModal: (modal) => set({ CVModal: modal }),
            setOffrejobOpen: (job) => set({ OffrejobOpen: job }),
            setOffreModalState: (modal) => set({ OffreModalState: modal }),
            setCarouselselectedTemplate: (template) => set({ carouselselectedTemplate: template }),
            setLastUsedTemplate: (templateName) => set({ lastUsedTemplate: templateName }),
            setJobId: (id) => set({ jobId: id }),
            selectCV: (doc) => set({ selectedCV: doc }),
            selectCoverLetter: (doc) => set({ selectedCoverLetter: doc }),
            addDocument: (docName: string, file: File) => set((state) => ({
                additionalDocuments: { ...state.additionalDocuments, [docName]: file }
            })),
            removeDocument: (docName) => set((state) => {
                const newDocs = { ...state.additionalDocuments };
                delete newDocs[docName];
                return { additionalDocuments: newDocs };
            }),
            setSelectedCVtypeBuild: (template) => set({ selectedCVtypeBuild: template }),
            setEmailTemplate: (template) => set({ emailTemplate: template }),
            updateEmailContent: (content) => set({ emailContent: content }),
            setRecipientEmail: (email) => set({ recipientEmail: email }),
            setEmailSubject: (subject) => set({ emailSubject: subject }),
            resetApplication: () => set({
                jobId: null,
                selectedCV: null,
                selectedCoverLetter: null,
                additionalDocuments: {},
                emailTemplate: 'modern',
                emailContent: '',
                recipientEmail: '',
                emailSubject: ''
            }),
        }),
        {
            name: 'application-storage', // localStorage key
            storage: createJSONStorage(() => localStorage),
            partialize: (state) => ({
                // Only persist these fields
                selectedCVtypeBuild: state.selectedCVtypeBuild,
                lastUsedTemplate: state.lastUsedTemplate,
                emailTemplate: state.emailTemplate,
            }),
        }
    )
);
//
