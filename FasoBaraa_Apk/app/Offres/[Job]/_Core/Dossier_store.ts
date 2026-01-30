import { Document as AppDocument } from "@/app/Candidat/Mes_Documents/_Documents/_Core/useDocumentStore";
import { create } from "zustand";

// Store pour le dossier de candidature
export interface DossierData {
    cv: AppDocument | File | null;
    cvType: 'imported' | 'generated' | null;
    signature?: string | null;
    dateSignature?: Date | null;
    signatureColor?: string | null;
    lettre: AppDocument | File | null;
    lettreType: 'imported' | 'generated' | null;
    isProcessing?: boolean;
    // Autres données du dossier à ajouter au besoin
}

type Dossier_Store = {
    Doc: DossierData;
    setCV: (cv: AppDocument | File | null) => void;
    setCVType: (type: 'imported' | 'generated' | null) => void;
    setLetter: (lettre: AppDocument | File | null) => void;
    setLetterType: (type: 'imported' | 'generated' | null) => void;
    setSignature: (signature: string | null, date: Date | null, color: string | null) => void;
    setIsProcessing: (loading: boolean) => void;
    removeSignature: () => void;
    resetDossier: () => void;
}

export const useBuildDos = create<Dossier_Store>()((set) => ({
    Doc: {
        cv: null,
        cvType: null,
        signature: null,
        dateSignature: null,
        lettre: null,
        lettreType: null,
        isProcessing: false
    },
    setCV: (cv) => set((state) => ({
        Doc: { ...state.Doc, cv }
    })),
    setCVType: (type) => set((state) => ({
        Doc: { ...state.Doc, cvType: type }
    })),
    setLetter: (lettre) => set((state) => ({
        Doc: { ...state.Doc, lettre }
    })),
    setLetterType: (type) => set((state) => ({
        Doc: { ...state.Doc, lettreType: type }
    })),
    setSignature: (signature, date, color) => set((state) => ({
        Doc: { ...state.Doc, signature: signature, dateSignature: date, signatureColor: color }
    })),
    setIsProcessing: (isProcessing) => set((state) => ({
        Doc: { ...state.Doc, isProcessing }
    })),
    removeSignature: () => set((state) => ({
        Doc: { ...state.Doc, signature: null, dateSignature: null, signatureColor: null }
    })),
    resetDossier: () => set({
        Doc: {
            cv: null,
            cvType: null,
            signature: null,
            dateSignature: null,
            signatureColor: null,
            lettre: null,
            lettreType: null
        }
    })
})
)

