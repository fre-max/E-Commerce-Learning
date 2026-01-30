
import { create } from "zustand";
import { persist } from "zustand/middleware";

export type form_Type = {
    prenom?: string;
    nom?: string;
    age?: string;
    nationalité?: string;
    email?: string;
    profession?: string;
    description?: string;
    telephone?: string;
    adresse?: string;
    photoProfil?: File | null | string;
};


export type RecipientInfo = {
    nom: string;
    entreprise: string;
    adresse: string;
    email: string;
    telephone: string;
};

export type LetterContent = {
    objet: string;
    salutation: string;
    introduction: string; // Pourquoi j'écris cette lettre
    motivation: string; // Pourquoi cette entreprise/poste m'intéresse
    competences: string; // Mes compétences et expériences pertinentes
    valeurAjoutee: string; // Ce que je peux apporter à l'entreprise
    conclusion: string; // Conclusion et disponibilité
    signature: string;
};

export type LettreMotivationStore = {
    Lettre_Personal_Info: form_Type;
    Recipient_Info: RecipientInfo;
    Letter_Content: LetterContent;
    changePersonalInfo: (info: Partial<form_Type>) => void;
    changeRecipientInfo: (info: Partial<RecipientInfo>) => void;
    changeLetterContent: (content: Partial<LetterContent>) => void;
};

export const useLettreMotivation = create<LettreMotivationStore>()(
    persist(
        (set) => ({
            Lettre_Personal_Info: {
                prenom: "",
                nom: "",
                age: "",
                nationalité: "",
                email: "",
                profession: "",
                description: "",
                telephone: "",
                adresse: "",
                photoProfil: ""
            },
            Recipient_Info: {
                nom: "",
                entreprise: "",
                adresse: "",
                email: "",
                telephone: ""
            },
            Letter_Content: {
                objet: "",
                salutation: "Madame, Monsieur,",
                introduction: "",
                motivation: "",
                competences: "",
                valeurAjoutee: "",
                conclusion: "",
                signature: "Cordialement,"
            },
            changePersonalInfo: (info) =>
                set((state) => ({
                    Lettre_Personal_Info: { ...state.Lettre_Personal_Info, ...info }
                })),
            changeRecipientInfo: (info) =>
                set((state) => ({
                    Recipient_Info: { ...state.Recipient_Info, ...info }
                })),
            changeLetterContent: (content) =>
                set((state) => ({
                    Letter_Content: { ...state.Letter_Content, ...content }
                })),
        }),
        {
            name: "LettreMotivationStore",
        }
    )
);
