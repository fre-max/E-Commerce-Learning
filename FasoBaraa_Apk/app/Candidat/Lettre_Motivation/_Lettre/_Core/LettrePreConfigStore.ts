import { syncFirestore } from "@/lib/zustand/Token/middleware/syncFirestore";
import { create } from "zustand";
import { persist } from "zustand/middleware";

/**
 * Types pour les styles et configurations des lettres
 */
export type StyleConfig = {
    color?: string;
    fontSize?: string;
    fontWeight?: string;
    fontStyle?: string;
    textDecoration?: string;
    fontFamily?: string;
};

/**
 * Structure des données variables pour la lettre
 */
export type field_data = {
    value: string;
    isVariable: boolean;
    style?: StyleConfig;
};

export type Lettre_Personal_Info = {
    data: {
        prenom?: field_data;
        nom?: field_data;
        age?: field_data;
        nationalité?: field_data;
        email?: field_data;
        profession?: field_data;
        description?: field_data;
        telephone?: field_data;
        adresse?: field_data;
        photoProfil?: { value: string | File | null; isVariable: boolean; style?: StyleConfig };
    };
    isVariable: boolean;
};

export type Recipient_Info = {
    data: {
        nom?: field_data;
        entreprise?: field_data;
        adresse?: field_data;
        email?: field_data;
        telephone?: field_data;
    };
    isVariable: boolean;
};

export type Letter_Content = {
    data: {
        objet?: field_data;
        salutation?: field_data;
        introduction?: field_data;
        motivation?: field_data;
        competences?: field_data;
        valeurAjoutee?: field_data;
        conclusion?: field_data;
        signature?: field_data;
    };
    isVariable: boolean;
};

export type Lettre_Info = {
    Lettre_Personal_Info: Lettre_Personal_Info;
    Recipient_Info: Recipient_Info;
    Letter_Content: Letter_Content;
    templateId: string;
    templateName: string;
};

export type General_Lettre_Info = {
    PreConfigUse: boolean;
    CurrentUseEmplacement: "1" | "2" | "3" | "null";
    EmplacementName: "useLettrePreConfig_1" | "useLettrePreConfig_2" | "useLettrePreConfig_3" | "null";
    ActiveSectionHighlight?: string | null; // ID de la section à mettre en évidence (ex: 'personal', 'recipient', 'content')
};

/**
 * Valeurs par défaut
 */
const DefaultLettreInfo: Lettre_Info = {
    Lettre_Personal_Info: { data: {}, isVariable: false }, // Verrouillé par défaut
    Recipient_Info: { data: {}, isVariable: true },   // Variable par défaut
    Letter_Content: { data: {}, isVariable: true },   // Variable par défaut
    templateId: "",
    templateName: ""
};

/**
 * Interfaces des Stores
 */
interface LettreStore {
    Lettre: Lettre_Info;
    userId: string;
    initialize: (userId: string) => void;
    fetchFromFirestore: () => Promise<void>;
    ChangeLettreState: (info: Partial<Lettre_Info>) => void;
    // Actions spécifiques pour simplifier l'édition
    changePersonalInfo: (info: Partial<Lettre_Personal_Info["data"]>) => void;
    changeRecipientInfo: (info: Partial<Recipient_Info["data"]>) => void;
    changeLetterContent: (info: Partial<Letter_Content["data"]>) => void;
}

const createLettreStore = (name: string) => create<LettreStore>()(
    syncFirestore(
        persist(
            (set, get) => ({
                userId: "anon",
                Lettre: { ...DefaultLettreInfo },

                initialize: (userId: string) => {
                    if (get().userId !== userId) {
                        set({ userId });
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
                        if (result.success && result.storeData?.[name]) {
                            set(result.storeData[name]);
                        }
                    } catch (error) {
                        console.error(`❌ [${name}] Firestore error:`, error);
                    }
                },

                ChangeLettreState: (info) => set((state) => ({
                    Lettre: { ...state.Lettre, ...info }
                })),

                changePersonalInfo: (info) => set((state) => ({
                    Lettre: {
                        ...state.Lettre,
                        Lettre_Personal_Info: {
                            ...state.Lettre.Lettre_Personal_Info,
                            data: { ...state.Lettre.Lettre_Personal_Info.data, ...info }
                        }
                    }
                })),

                changeRecipientInfo: (info) => set((state) => ({
                    Lettre: {
                        ...state.Lettre,
                        Recipient_Info: {
                            ...state.Lettre.Recipient_Info,
                            data: { ...state.Lettre.Recipient_Info.data, ...info }
                        }
                    }
                })),

                changeLetterContent: (info) => set((state) => ({
                    Lettre: {
                        ...state.Lettre,
                        Letter_Content: {
                            ...state.Lettre.Letter_Content,
                            data: { ...state.Lettre.Letter_Content.data, ...info }
                        }
                    }
                })),
            }),
            { name }
        ),
        name
    )
);

export const useLettrePreConfig_1 = createLettreStore('LettrePreConfig_1');
export const useLettrePreConfig_2 = createLettreStore('LettrePreConfig_2');
export const useLettrePreConfig_3 = createLettreStore('LettrePreConfig_3');

/**
 * Store pour les infos générales
 */
interface GeneralLettreStore {
    GeneralLettreInfo: General_Lettre_Info;
    userId: string;
    initialize: (userId: string) => void;
    fetchFromFirestore: () => Promise<void>;
    GeneralLettreInfoChange: (info: Partial<General_Lettre_Info>) => void;
}

export const useLettre_PreConfig_General_Info = create<GeneralLettreStore>()(
    syncFirestore(
        persist(
            (set, get) => ({
                userId: "anon",
                GeneralLettreInfo: {
                    PreConfigUse: false,
                    CurrentUseEmplacement: "null",
                    EmplacementName: "null",
                    ActiveSectionHighlight: ""
                },

                initialize: (userId: string) => {
                    if (get().userId !== userId) {
                        set({ userId });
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
                        if (result.success && result.storeData?.Lettre_PreConfig_General_Info) {
                            set(result.storeData.Lettre_PreConfig_General_Info);
                        }
                    } catch (error) {
                        console.error('❌ [LettreGeneral] Firestore error:', error);
                    }
                },

                GeneralLettreInfoChange: (info) => set((state) => ({
                    GeneralLettreInfo: { ...state.GeneralLettreInfo, ...info }
                }))
            }),
            { name: "Lettre_PreConfig_General_Info" }
        ),
        'Lettre_PreConfig_General_Info'
    )
);
