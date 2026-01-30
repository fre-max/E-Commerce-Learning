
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

const getUserIdFromCookie = () => {
    if (typeof window === 'undefined') return null;

    const cookie = document.cookie
        .split('; ')
        .find(row => row.startsWith('Auth='));

    if (!cookie) return null;

    const encryptedId = cookie.split('=')[1];

    return encryptedId;
};

//////////////////////////////////////////////////////////////////////////////////////////////////////////

export type Lettre_Personal_Info = {
    data: {
        prenom?: {
            value: string, isVariable: boolean
            style?: StyleConfig
        },
        nom?: {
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
        profession?: {
            value: string, isVariable: boolean
            style?: StyleConfig
        },
        description?: {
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

export type Recipient_Info = {
    data: {
        nom?: {
            value: string, isVariable: boolean
            style?: StyleConfig
        },
        entreprise?: {
            value: string, isVariable: boolean
            style?: StyleConfig
        },
        adresse?: {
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
    },
    isVariable?: boolean
}

export type Letter_Content = {
    data: {
        objet?: {
            value: string, isVariable: boolean
            style?: StyleConfig
        },
        salutation?: {
            value: string, isVariable: boolean
            style?: StyleConfig
        },
        introduction?: {
            value: string, isVariable: boolean
            style?: StyleConfig
        },
        motivation?: {
            value: string, isVariable: boolean
            style?: StyleConfig
        },
        competences?: {
            value: string, isVariable: boolean
            style?: StyleConfig
        },
        valeurAjoutee?: {
            value: string, isVariable: boolean
            style?: StyleConfig
        },
        conclusion?: {
            value: string, isVariable: boolean
            style?: StyleConfig
        },
        signature?: {
            value: string, isVariable: boolean
            style?: StyleConfig
        },
    },
    isVariable?: boolean
}


type Lettre1_State = { Lettre1Info: { isUse: boolean, templeteName: string, templeteId: string }, ChangeLettre1State: (Info: { isUse: boolean, templeteName: string, templeteId: string }) => void }

type PersoInfo = {
    Lettre_Personal_Info: Lettre_Personal_Info,
    changePersonalInfo: (info: Lettre_Personal_Info) => void
}

type RecipientInfo_Store = {
    Recipient_Info: Recipient_Info,
    changeRecipientInfo: (info: Recipient_Info) => void
}

type LetterContent_Store = {
    Letter_Content: Letter_Content,
    changeLetterContent: (info: Letter_Content) => void
}

export type LettreBuildType = Lettre1_State & PersoInfo & RecipientInfo_Store & LetterContent_Store;

export const useLettrePreConfig_1 = create<LettreBuildType>()(
    persist(
        (set) => ({
            Lettre1Info: { isUse: false, templeteName: "", templeteId: "" },
            ChangeLettre1State: (Info) => set((state) => ({ Lettre1Info: Info })),

            Lettre_Personal_Info: { data: {}, isVariable: false },
            changePersonalInfo: (info) => set((state) => ({ Lettre_Personal_Info: info })),

            Recipient_Info: { data: {}, isVariable: false },
            changeRecipientInfo: (info) => set((state) => ({ Recipient_Info: info })),

            Letter_Content: { data: {}, isVariable: false },
            changeLetterContent: (info) => set((state) => ({ Letter_Content: info })),
        }),
        {
            name: "LettrePrConfig_1",
        }
    )
);


////////////////////Lettre-Preconfig 2/////////////////////

type Lettre2_State = { Lettre2Info: { isUse: boolean, templeteName: string, templeteId: string }, ChangeLettre2State: (Info: { isUse: boolean, templeteName: string, templeteId: string }) => void }
export type LettreBuildType2 = Lettre2_State & PersoInfo & RecipientInfo_Store & LetterContent_Store;


export const useLettrePreConfig_2 = create<LettreBuildType2>()(
    persist(
        (set) => ({
            Lettre2Info: { isUse: false, templeteName: "", templeteId: "" },
            ChangeLettre2State: (Info) => set((state) => ({ Lettre2Info: Info })),

            Lettre_Personal_Info: { data: {}, isVariable: false },
            changePersonalInfo: (info) => set((state) => ({ Lettre_Personal_Info: info })),

            Recipient_Info: { data: {}, isVariable: false },
            changeRecipientInfo: (info) => set((state) => ({ Recipient_Info: info })),

            Letter_Content: { data: {}, isVariable: false },
            changeLetterContent: (info) => set((state) => ({ Letter_Content: info })),
        }),
        {
            name: "LettrePrConfig_2",
        }
    )
);

////////////////////Lettre-Preconfig 3/////////////////////
type Lettre3_State = { Lettre3Info: { isUse: boolean, templeteName: string, templeteId: string }, ChangeLettre3State: (Info: { isUse: boolean, templeteName: string, templeteId: string }) => void }

export type LettreBuildType3 = Lettre3_State & PersoInfo & RecipientInfo_Store & LetterContent_Store;


export const useLettrePreConfig_3 = create<LettreBuildType3>()(
    persist(
        (set) => ({
            Lettre3Info: { isUse: false, templeteName: "", templeteId: "" },
            ChangeLettre3State: (Info) => set((state) => ({ Lettre3Info: Info })),

            Lettre_Personal_Info: { data: {}, isVariable: false },
            changePersonalInfo: (info) => set((state) => ({ Lettre_Personal_Info: info })),

            Recipient_Info: { data: {}, isVariable: false },
            changeRecipientInfo: (info) => set((state) => ({ Recipient_Info: info })),

            Letter_Content: { data: {}, isVariable: false },
            changeLetterContent: (info) => set((state) => ({ Letter_Content: info })),
        }),
        {
            name: "LettrePrConfig_3",
        }
    )
);

/////////////////////////////General Info Store/////////////////////////////////////////

type GeneralLettreInfo_State = { PreConfigUse: boolean, CurrentUseEmplacement: "1" | "2" | "3" | "null", EmplacementName: "useLettrePreConfig_1" | "useLettrePreConfig_2" | "useLettrePreConfig_3" | "null" }

type GeneralLettreInfo_Change = (info: GeneralLettreInfo_State) => void

export const useLettre_PreConfig_General_Info = create<{ GeneralInfo: GeneralLettreInfo_State, GeneralInfoChange: GeneralLettreInfo_Change }>()(
    persist(
        (set) => ({
            GeneralInfo: { PreConfigUse: false, CurrentUseEmplacement: "null", EmplacementName: "null" },
            GeneralInfoChange: (Info) => set((state) => ({ GeneralInfo: Info })),
        }),
        {
            name: "Lettre_PreConfig_General_Info",
        }
    )
);
