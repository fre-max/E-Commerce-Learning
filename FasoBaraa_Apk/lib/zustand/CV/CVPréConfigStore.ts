"use client"

import { syncFirestore } from "@/lib/zustand/Token/middleware/syncFirestore";
import { create } from "zustand";
import { persist } from "zustand/middleware";


export type StyleConfig = {
    color?: string;
    fontSize?: string;
    fontWeight?: string;
    fontStyle?: string;
    textDecoration?: string;
    fontFamily?: string;
};



//////////////////////////////////////////////////////////////////////////////////////////////////////////

export type Personal_Info = {
    data: {
        prenom?: {
            value: string, isVariable: boolean
            style?: StyleConfig
        },
        nom?: {
            value: string, isVariable: boolean
            style?: StyleConfig
        },
        profession?: {
            value: string, isVariable: boolean
            style?: StyleConfig
        },
        description?: {
            value: string, isVariable: boolean
            style?: StyleConfig
        },
        age?: {
            value: string, isVariable: boolean
            style?: StyleConfig
        },
        nationalité?: {
            value: string, isVariable: boolean
            style?: StyleConfig
        },
        email?: {
            value: string, isVariable: boolean
            style?: StyleConfig
        },
        telephone?: {
            value: string, isVariable: boolean
            style?: StyleConfig
        },
        adresse?: {
            value: string, isVariable: boolean
            style?: StyleConfig
        },
        photoProfil?: {
            value: string | File | null, isVariable: boolean
            style?: StyleConfig
        }
    },
    isVariable?: boolean
}

export type Etude_Info = {
    data: Array<{
        id?: string;
        diplome?: {
            value: string, isVariable: boolean
            style?: StyleConfig
        };
        ecole?: {
            value: string, isVariable: boolean
            style?: StyleConfig
        };
        dateDebut?: {
            value: string, isVariable: boolean
            style?: StyleConfig
        };
        dateFin?: {
            value: string, isVariable: boolean
            style?: StyleConfig
        };
        description?: {
            value: string, isVariable: boolean
            style?: StyleConfig
        };
    }>,
    isVariable?: boolean
}

type Etude_Store = {
    Etude: Etude_Info;
    changeEtudeInfo: (info: Etude_Info) => void;
};


export type experiences = {
    data: Array<{
        id?: string,
        poste?: {
            value: string, isVariable: boolean
            style?: StyleConfig
        },
        entreprise?: {
            value: string, isVariable: boolean
            style?: StyleConfig
        },
        dateDebut?: {
            value: string, isVariable: boolean
            style?: StyleConfig
        },
        dateFin?: {
            value: string, isVariable: boolean
            style?: StyleConfig
        },
        description?: {
            value: string, isVariable: boolean
            style?: StyleConfig
        },
    }>,
    isVariable?: boolean
}

export type Formation_Info = {
    data: Array<{
        id?: String,
        nom?: {
            value: string, isVariable: boolean
            style?: StyleConfig
        },
        structure?: {
            value: string, isVariable: boolean
            style?: StyleConfig
        },
        dateDebut?: {
            value: string, isVariable: boolean
            style?: StyleConfig
        },
        dateFin?: {
            value: string, isVariable: boolean
            style?: StyleConfig
        },
        description?: {
            value: string, isVariable: boolean
            style?: StyleConfig
        },
    }>
    isVariable?: boolean
};

export type Projets_Info = {
    data: Array<{
        id?: string;
        titre?: {
            value: string, isVariable: boolean
            style?: StyleConfig
        };
        description?: {
            value: string, isVariable: boolean
            style?: StyleConfig
        };
        lien?: {
            value: string, isVariable: boolean
            style?: StyleConfig
        };
    }>;
    isVariable?: boolean
};

export type Competence =
    {
        data: Array<{
            id: string,
            text?: { value: string, style?: StyleConfig },
            rate?: number
        }>,
        isVariable?: boolean
    };

export type langues = {
    data: Array<{
        index?: number,
        id: string,
        text: { value: string, style?: StyleConfig },
        rate?: number
    }>,
    isVariable?: boolean
};


export type centresInteret = {
    data: Array<{
        id: string;
        text: { value: string, style?: StyleConfig };
    }>,
    isVariable?: boolean
}


export type PreConfigField =
    | { value: string; isVariable: boolean; style?: StyleConfig }
    | { value: string | File | null; isVariable: boolean; style?: StyleConfig }
    | undefined;

export type PreConfigTab =
    | Personal_Info
    | Etude_Info
    | experiences
    | Formation_Info
    | Projets_Info
    | Competence
    | langues
    | centresInteret;



type CVCommonStore = {
    userId: string;
    initialize: (userId: string) => void;
    fetchFromFirestore: () => Promise<void>;
}

type CV_Slot_State = { CVInfo: { isUse: boolean, templeteName: string, templeteId: string }, ChangeCVState: (Info: { isUse: boolean, templeteName: string, templeteId: string }) => void }
type PersoInfo = { Personal_Info: Personal_Info, changePersoInfo: (info: Personal_Info) => void }
type Experience_Store = { Experience: experiences, changeExpInfo: (info: experiences) => void }
type Formation_Store = { Formation: Formation_Info, changeFormationInfo: (info: Formation_Info) => void }
type Projets_Store = { Projets: Projets_Info, changeProjetsInfo: (info: Projets_Info) => void }
type Skills_Store = { Skills: Competence, changeSkillsInfo: (info: Competence) => void }
type Langues_Store = { Langues: langues, changeLangueInfo: (info: langues) => void }
type CentresInteret_Store = { CentresInteret: centresInteret, changeInteretInfo: (info: centresInteret) => void }

export type CVBuildType = CV_Slot_State & PersoInfo & Etude_Store & Experience_Store & Formation_Store & Projets_Store & Skills_Store & Langues_Store & CentresInteret_Store & CVCommonStore;

const createCVStore = (name: string, storageName: string) => create<CVBuildType>()(
    syncFirestore(
        persist(
            (set, get) => ({
                userId: "anon",
                CVInfo: { isUse: false, templeteName: "", templeteId: "" },
                ChangeCVState: (Info) => set((state) => ({ CVInfo: Info })),

                Personal_Info: { data: {}, isVariable: false },
                changePersoInfo: (info) => set((state) => ({ Personal_Info: info })),

                Etude: { data: [], isVariable: true },
                changeEtudeInfo: (info) => set((state) => ({ Etude: info })),

                Experience: { data: [], isVariable: true },
                changeExpInfo: (info) => set((state) => ({ Experience: info })),

                Formation: { data: [], isVariable: true },
                changeFormationInfo: (info) => set((state) => ({ Formation: info })),

                Projets: { data: [], isVariable: true },
                changeProjetsInfo: (info) => set((state) => ({ Projets: info })),

                Skills: { data: [], isVariable: true },
                changeSkillsInfo: (info) => set((state) => ({ Skills: info })),

                Langues: { data: [], isVariable: true },
                changeLangueInfo: (info) => set((state) => ({ Langues: info })),

                CentresInteret: { data: [], isVariable: true },
                changeInteretInfo: (info) => set((state) => ({ CentresInteret: info })),

                initialize: (userId) => {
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
                        if (result.success && result.storeData?.[storageName]) {
                            set(result.storeData[storageName]);
                        }
                    } catch (error) {
                        console.error(`❌ [${storageName}] Firestore error:`, error);
                    }
                },
            }),
            { name: storageName }
        ),
        storageName
    )
);

export const useCVPreConfig_1 = createCVStore('CVPreConfig_1', 'CVPrConfig_1');
export const useCVPreConfig_2 = createCVStore('CVPreConfig_2', 'CVPrConfig_2');
export const useCVPreConfig_3 = createCVStore('CVPreConfig_3', 'CVPrConfig_3');

/////////////////////////////General Info Store/////////////////////////////////////////

export type GeneralInfo_State = {
    PreConfigUse: boolean,
    CurrentUseEmplacement: "1" | "2" | "3" | "null",
    EmplacementName: "useCVPreConfig_1" | "useCVPreConfig_2" | "useCVPreConfig_3" | "null",
    sectionsLayout?: Record<string, { forceNewPage: boolean }>,
    ActiveSectionHighlight?: string | null
}

type GeneralInfo_Store = {
    GeneralInfo: GeneralInfo_State;
    GeneralInfoChange: (info: GeneralInfo_State) => void;
} & CVCommonStore;

export const useCV_PreConfig_General_Info = create<GeneralInfo_Store>()(
    syncFirestore(
        persist(
            (set, get) => ({
                userId: "anon",
                GeneralInfo: {
                    PreConfigUse: false,
                    CurrentUseEmplacement: "null",
                    EmplacementName: "null",
                    sectionsLayout: {},
                    ActiveSectionHighlight: ""
                },
                GeneralInfoChange: (Info) => set((state) => ({
                    GeneralInfo: {
                        ...Info,
                        sectionsLayout: Info.sectionsLayout || state.GeneralInfo.sectionsLayout || {},
                        ActiveSectionHighlight: Info.ActiveSectionHighlight ?? state.GeneralInfo.ActiveSectionHighlight
                    }
                })),

                initialize: (userId) => {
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
                        if (result.success && result.storeData?.CV_PreConfig_General_Info) {
                            set(result.storeData.CV_PreConfig_General_Info);
                        }
                    } catch (error) {
                        console.error('❌ [GeneralInfo] Firestore error:', error);
                    }
                },
            }),
            { name: "CV_PreConfig_General_Info" }
        ),
        'CV_PreConfig_General_Info'
    )
);
