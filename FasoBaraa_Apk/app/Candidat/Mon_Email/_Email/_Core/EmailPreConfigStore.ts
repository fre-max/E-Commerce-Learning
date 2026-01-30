import { syncFirestore } from "@/lib/zustand/Token/middleware/syncFirestore";
import { create } from "zustand";
import { persist } from "zustand/middleware";

/**
 * Types pour les données d'un email pré-configuré
 */
export type EmailData = {
    subject: string;
    body: string;
    variables: Record<string, string>;
    templateId: number | null;
    style: {
        color?: string;
        fontFamily?: string;
    };
};

export type Email_Info = {
    data: EmailData;
    isVariable: boolean;
};

export type General_Email_Info = {
    PreConfigUse: boolean;
    CurrentUseEmplacement: "1" | "2" | "3" | "null";
    EmplacementName: "useEmailPreConfig_1" | "useEmailPreConfig_2" | "useEmailPreConfig_3" | "null";
};

/**
 * Valeurs par défaut pour les emails
 */
const DefaultEmailData: EmailData = {
    subject: "",
    body: "",
    variables: {},
    templateId: null,
    style: {}
};

/**
 * Store pour l'emplacement 1
 */
interface EmailStore_1 {
    Email: Email_Info;
    userId: string;
    initialize: (userId: string) => void;
    fetchFromFirestore: () => Promise<void>;
    ChangeEmailState: (info: Partial<EmailData>) => void;
    changeEmailInfo: (info: Email_Info) => void;
}

export const useEmailPreConfig_1 = create<EmailStore_1>()(
    syncFirestore(
        persist(
            (set, get) => ({
                userId: "anon",
                Email: { data: DefaultEmailData, isVariable: false },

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
                        if (result.success && result.storeData?.EmailPreConfig_1) {
                            set(result.storeData.EmailPreConfig_1);
                        }
                    } catch (error) {
                        console.error('❌ [EmailPreConfig_1] Firestore error:', error);
                    }
                },

                ChangeEmailState: (info) => set((state) => ({
                    Email: {
                        ...state.Email,
                        data: { ...state.Email.data, ...info }
                    }
                })),

                changeEmailInfo: (info) => set({ Email: info })
            }),
            { name: "EmailPreConfig_1" }
        ),
        'EmailPreConfig_1'
    )
);

/**
 * Store pour l'emplacement 2
 */
interface EmailStore_2 {
    Email: Email_Info;
    userId: string;
    initialize: (userId: string) => void;
    fetchFromFirestore: () => Promise<void>;
    ChangeEmailState: (info: Partial<EmailData>) => void;
    changeEmailInfo: (info: Email_Info) => void;
}

export const useEmailPreConfig_2 = create<EmailStore_2>()(
    syncFirestore(
        persist(
            (set, get) => ({
                userId: "anon",
                Email: { data: DefaultEmailData, isVariable: false },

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
                        if (result.success && result.storeData?.EmailPreConfig_2) {
                            set(result.storeData.EmailPreConfig_2);
                        }
                    } catch (error) {
                        console.error('❌ [EmailPreConfig_2] Firestore error:', error);
                    }
                },

                ChangeEmailState: (info) => set((state) => ({
                    Email: {
                        ...state.Email,
                        data: { ...state.Email.data, ...info }
                    }
                })),

                changeEmailInfo: (info) => set({ Email: info })
            }),
            { name: "EmailPreConfig_2" }
        ),
        'EmailPreConfig_2'
    )
);

/**
 * Store pour l'emplacement 3
 */
interface EmailStore_3 {
    Email: Email_Info;
    userId: string;
    initialize: (userId: string) => void;
    fetchFromFirestore: () => Promise<void>;
    ChangeEmailState: (info: Partial<EmailData>) => void;
    changeEmailInfo: (info: Email_Info) => void;
}

export const useEmailPreConfig_3 = create<EmailStore_3>()(
    syncFirestore(
        persist(
            (set, get) => ({
                userId: "anon",
                Email: { data: DefaultEmailData, isVariable: false },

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
                        if (result.success && result.storeData?.EmailPreConfig_3) {
                            set(result.storeData.EmailPreConfig_3);
                        }
                    } catch (error) {
                        console.error('❌ [EmailPreConfig_3] Firestore error:', error);
                    }
                },

                ChangeEmailState: (info) => set((state) => ({
                    Email: {
                        ...state.Email,
                        data: { ...state.Email.data, ...info }
                    }
                })),

                changeEmailInfo: (info) => set({ Email: info })
            }),
            { name: "EmailPreConfig_3" }
        ),
        'EmailPreConfig_3'
    )
);

/**
 * Store pour les infos générales (emplacement courant, etc.)
 */
interface GeneralEmailStore {
    GeneralEmailInfo: General_Email_Info;
    userId: string;
    initialize: (userId: string) => void;
    fetchFromFirestore: () => Promise<void>;
    GeneralEmailInfoChange: (info: Partial<General_Email_Info>) => void;
}

export const useEmail_PreConfig_General_Info = create<GeneralEmailStore>()(
    syncFirestore(
        persist(
            (set, get) => ({
                userId: "anon",
                GeneralEmailInfo: {
                    PreConfigUse: false,
                    CurrentUseEmplacement: "null",
                    EmplacementName: "null"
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
                        if (result.success && result.storeData?.Email_PreConfig_General_Info) {
                            set(result.storeData.Email_PreConfig_General_Info);
                        }
                    } catch (error) {
                        console.error('❌ [EmailGeneral] Firestore error:', error);
                    }
                },

                GeneralEmailInfoChange: (info) => set((state) => ({
                    GeneralEmailInfo: { ...state.GeneralEmailInfo, ...info }
                }))
            }),
            { name: "Email_PreConfig_General_Info" }
        ),
        'Email_PreConfig_General_Info'
    )
);
