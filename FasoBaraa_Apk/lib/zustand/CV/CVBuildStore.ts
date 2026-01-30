
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { DefaultValue } from "../../constants";


export type StyleConfig = {
    color?: string;
    fontSize?: string;
    fontWeight?: string;
    fontStyle?: string;
    textDecoration?: string;
    fontFamily?: string;
};


export type Personal_Info_Type = {
    prenom?: {
        value: string,
        style?: StyleConfig
    },
    nom?: {
        value: string,
        style?: StyleConfig
    },
    profession?: {
        value: string,
        style?: StyleConfig
    },
    description?: {
        value: string,
        style?: StyleConfig
    },
    age?: {
        value: string,
        style?: StyleConfig
    },
    nationalité?: {
        value: string,
        style?: StyleConfig
    },
    email?: {
        value: string,
        style?: StyleConfig
    },
    telephone?: {
        value: string,
        style?: StyleConfig
    },
    adresse?: {
        value: string,
        style?: StyleConfig
    },
    signature?: {
        value: string,
        style?: StyleConfig
    },
    photoProfil?: {
        value: string | File | null,
        style?: StyleConfig
    }

};

export type Etude_Info_Type = Array<{
    id?: string;
    diplome?: {
        value: string,
        style?: StyleConfig
    };
    ecole?: {
        value: string,
        style?: StyleConfig
    };
    dateDebut?: {
        value: string,
        style?: StyleConfig
    };
    dateFin?: {
        value: string,
        style?: StyleConfig
    };
    description?: {
        value: string,
        style?: StyleConfig
    };
}>;


export type experiences_Type = Array<{
    id?: string,
    poste?: {
        value: string,
        style?: StyleConfig
    },
    entreprise?: {
        value: string,
        style?: StyleConfig
    },
    dateDebut?: {
        value: string,
        style?: StyleConfig
    },
    dateFin?: {
        value: string,
        style?: StyleConfig
    },
    description?: {
        value: string,
        style?: StyleConfig
    },
}>;


export type Formation_Info_Type = Array<{
    id?: String,
    nom?: {
        value: string,
        style?: StyleConfig
    },
    structure?: {
        value: string,
        style?: StyleConfig
    },
    dateDebut?: {
        value: string,
        style?: StyleConfig
    },
    dateFin?: {
        value: string,
        style?: StyleConfig
    },
    description?: {
        value: string,
        style?: StyleConfig
    },
}>
    ;

export type Projets_Info_Type = Array<{
    id?: string;
    titre?: {
        value: string,
        style?: StyleConfig
    };
    description?: {
        value: string,
        style?: StyleConfig
    };
    lien?: {
        value: string,
        style?: StyleConfig
    };
}>;


export type Competence_Type = Array<{
    id: string,
    text?: { value: string, style?: StyleConfig },
    rate?: number
}>;


export type langues_Type =
    Array<{
        index?: number,
        id: string,
        text: { value: string, style?: StyleConfig },
        rate?: number
    }>;


export type centresInteret_Type =
    Array<{
        id: string;
        text: { value: string, style?: StyleConfig };
    }>;


// Aliases pour compatibilité
export type Etude_Info = Etude_Info_Type;
export type experiences = experiences_Type;
export type Formation_Info = Formation_Info_Type;
export type Projets_Info = Projets_Info_Type;
export type Competence = Competence_Type;
export type langues = langues_Type;
export type centresInteret = centresInteret_Type;





type PersoInfo = {
    Personal_Info: Personal_Info_Type,
    changePersoInfo: (info: Personal_Info_Type) => void
}

type Etude_Store = {
    Etude: Etude_Info_Type;
    changeEtudeInfo: (info: Etude_Info_Type) => void;
    // removeEtude: (index: number) => void;
};
type Experience_Store = { Experience: experiences_Type, changeExpInfo: (info: experiences_Type) => void }
type Formation_Store = { Formation: Formation_Info_Type, changeFormationInfo: (info: Formation_Info_Type) => void }
type Projets_Store = { Projets: Projets_Info_Type, changeProjetsInfo: (info: Projets_Info_Type) => void }
type Skills_Store = { Skills: Competence_Type, changeSkillsInfo: (info: Competence_Type) => void }
type Langues_Store = { Langues: langues_Type, changeLangueInfo: (info: langues_Type) => void }
type CentresInteret_Store = { CentresInteret: centresInteret_Type, changeInteretInfo: (info: centresInteret_Type) => void }

export type CVBuildType = PersoInfo & Etude_Store & Experience_Store & Formation_Store & Projets_Store & Skills_Store & Langues_Store & CentresInteret_Store & {
    userId: string;
    initialize: (userId: string) => void;
    reset: () => void;
};

/**
 * Store React de construction de CV avec scoping userId
 */
export const useCVBuildStore = create<CVBuildType>()(
    persist(
        (set, get) => ({
            userId: 'anon',

            Personal_Info: DefaultValue.UserPersonal_Info,
            changePersoInfo: (info) => set({ Personal_Info: info }),

            Etude: DefaultValue.UserEtude,
            changeEtudeInfo: (info) => set({ Etude: info }),

            Experience: DefaultValue.UserExperience,
            changeExpInfo: (info) => set({ Experience: info }),

            Formation: DefaultValue.UserFormation,
            changeFormationInfo: (info) => set({ Formation: info }),

            Projets: DefaultValue.UserProjets,
            changeProjetsInfo: (info) => set({ Projets: info }),

            Skills: DefaultValue.UserSkills,
            changeSkillsInfo: (info) => set({ Skills: info }),

            Langues: DefaultValue.UserLangues,
            changeLangueInfo: (info) => set({ Langues: info }),

            CentresInteret: DefaultValue.UserCentresInteret,
            changeInteretInfo: (info) => set({ CentresInteret: info }),

            // Initialiser avec un userId
            initialize: (userId: string) => {
                const currentUserId = get().userId;
                if (currentUserId !== userId) {
                    set({
                        userId,
                        Personal_Info: DefaultValue.UserPersonal_Info,
                        Etude: DefaultValue.UserEtude,
                        Experience: DefaultValue.UserExperience,
                        Formation: DefaultValue.UserFormation,
                        Projets: DefaultValue.UserProjets,
                        Skills: DefaultValue.UserSkills,
                        Langues: DefaultValue.UserLangues,
                        CentresInteret: DefaultValue.UserCentresInteret,
                    });
                }
            },

            reset: () => {
                set({
                    Personal_Info: DefaultValue.UserPersonal_Info,
                    Etude: DefaultValue.UserEtude,
                    Experience: DefaultValue.UserExperience,
                    Formation: DefaultValue.UserFormation,
                    Projets: DefaultValue.UserProjets,
                    Skills: DefaultValue.UserSkills,
                    Langues: DefaultValue.UserLangues,
                    CentresInteret: DefaultValue.UserCentresInteret,
                });
            }
        }),
        {
            name: 'cv-build-storage',
            partialize: (state) => ({
                userId: state.userId,
                Personal_Info: state.Personal_Info,
                Etude: state.Etude,
                Experience: state.Experience,
                Formation: state.Formation,
                Projets: state.Projets,
                Skills: state.Skills,
                Langues: state.Langues,
                CentresInteret: state.CentresInteret,
            }),
        }
    )
);
