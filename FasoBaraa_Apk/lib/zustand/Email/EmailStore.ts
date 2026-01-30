import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface EmailSender {
    prenom: string;
    nom: string;
    email: string;
    telephone: string;
    adresse: string;
    profession: string;
    photoProfil?: string;
    age?: string;
    nationalite?: string;
    description?: string;
}

export interface EmailRecipient {
    nom: string;
    email: string;
    entreprise: string;
    telephone?: string;
    adresse?: string;
}

export interface EmailContent {
    objet: string;
    salutation: string;
    introduction: string;
    motivation: string;
    competences: string;
    valeurAjoutee: string;
    conclusion: string;
    signature: string;
}

export interface EmailState {
    sender: EmailSender;
    recipient: EmailRecipient;
    content: EmailContent;

    setSender: (sender: Partial<EmailSender>) => void;
    setRecipient: (recipient: Partial<EmailRecipient>) => void;
    setContent: (content: Partial<EmailContent>) => void;
}

export const useEmailStore = create<EmailState>()(
    persist(
        (set) => ({
            sender: {
                prenom: "",
                nom: "",
                email: "",
                telephone: "",
                adresse: "",
                profession: "",
                age: "",
                nationalite: "",
                description: "",
            },
            recipient: {
                nom: "",
                email: "",
                entreprise: "",
            },
            content: {
                objet: "",
                salutation: "",
                introduction: "",
                motivation: "",
                competences: "",
                valeurAjoutee: "",
                conclusion: "",
                signature: "",
            },

            setSender: (sender) =>
                set((state) => ({ sender: { ...state.sender, ...sender } })),
            setRecipient: (recipient) =>
                set((state) => ({ recipient: { ...state.recipient, ...recipient } })),
            setContent: (content) =>
                set((state) => ({ content: { ...state.content, ...content } })),
        }),
        {
            name: "email-storage",
        }
    )
);
