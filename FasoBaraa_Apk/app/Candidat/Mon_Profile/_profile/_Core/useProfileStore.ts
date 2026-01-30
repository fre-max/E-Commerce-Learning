"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import {
    Competence,
    Etude_Info,
    Experience_Info,
    Formation_Info,
    Interet_Info,
    Langue_Info,
    Personal_Info,
    Projets_Info,
    UserNotifications,
    UserPreferences,
    UserPrivacy
} from "./Constant_Profile";
export {
    type Competence,
    type Etude_Info,
    type Experience_Info,
    type Formation_Info,
    type Interet_Info,
    type Langue_Info,
    type Personal_Info,
    type Projets_Info,
    type UserNotifications,
    type UserPreferences,
    type UserPrivacy
} from "./Constant_Profile";

export type PersoInfoStore = {
    UserPersonal_Info: Personal_Info;
    UserchangePersoInfo: (info: Personal_Info) => void;
};

export type EtudeStore = {
    UserEtude: Etude_Info;
    UserchangeEtudeInfo: (info: Etude_Info) => void;
};

export type ExperienceStore = {
    UserExperience: Experience_Info;
    UserchangeExpInfo: (info: Experience_Info) => void;
};

export type FormationStore = {
    UserFormation: Formation_Info;
    UserchangeFormationInfo: (info: Formation_Info) => void;
};

export type ProjetsStore = {
    UserProjets: Projets_Info;
    UserchangeProjetsInfo: (info: Projets_Info) => void;
};

export type SkillsStore = {
    UserSkills: Competence;
    UserchangeSkillsInfo: (info: Competence) => void;
};

export type LanguesStore = {
    UserLangues: Langue_Info;
    UserchangeLangueInfo: (info: Langue_Info) => void;
};

export type CentresInteretStore = {
    UserCentresInteret: Interet_Info;
    UserchangeInteretInfo: (info: Interet_Info) => void;
};

export type SkillsTechStore = {
    UserSkillsTech: Competence;
    UserchangeSkillsTechInfo: (info: Competence) => void;
};

export type PreferenceStore = {
    UserPreferences: UserPreferences;
    UserchangePreferences: (info: UserPreferences) => void;
};

export type NotificationStore = {
    UserNotifications: UserNotifications;
    UserchangeNotifications: (info: UserNotifications) => void;
};

export type PrivacyStore = {
    UserPrivacy: UserPrivacy;
    UserchangePrivacy: (info: UserPrivacy) => void;
};

export type UserProfileStore =
    PersoInfoStore &
    EtudeStore &
    ExperienceStore &
    FormationStore &
    ProjetsStore &
    SkillsStore &
    LanguesStore &
    CentresInteretStore &
    SkillsTechStore &
    PreferenceStore &
    NotificationStore &
    PrivacyStore & {
        userId: string;
        SavedJobs: number[];
        initialize: (userId: string) => void;
        fetchFromFirestore: () => Promise<void>;
        toggleSavedJob: (id: number) => void;
        reset: () => void;
    };

export const useProfileStore = create<UserProfileStore>()(
    persist(
        (set, get) => ({
            userId: 'anon',

            UserPersonal_Info: {},
            UserchangePersoInfo: (info: Personal_Info) => set({ UserPersonal_Info: info }),

            UserEtude: [],
            UserchangeEtudeInfo: (info: Etude_Info) => set({ UserEtude: info }),

            UserExperience: [],
            UserchangeExpInfo: (info: Experience_Info) => set({ UserExperience: info }),

            UserFormation: [],
            UserchangeFormationInfo: (info: Formation_Info) => set({ UserFormation: info }),

            UserProjets: [],
            UserchangeProjetsInfo: (info: Projets_Info) => set({ UserProjets: info }),

            UserSkills: [],
            UserchangeSkillsInfo: (info: Competence) => set({ UserSkills: info }),

            UserLangues: [],
            UserchangeLangueInfo: (info: Langue_Info) => set({ UserLangues: info }),

            UserCentresInteret: [],
            UserchangeInteretInfo: (info: Interet_Info) => set({ UserCentresInteret: info }),

            UserSkillsTech: [],
            UserchangeSkillsTechInfo: (info: Competence) => set({ UserSkillsTech: info }),

            UserPreferences: {
                positions: [],
                sectors: [],
                contractTypes: [],
                salaryRange: { min: 0, max: 0 },
                locations: [],
                availability: "",
                workMode: [],
            },
            UserchangePreferences: (info: UserPreferences) => set({ UserPreferences: info }),

            UserNotifications: [],
            UserchangeNotifications: (info: UserNotifications) => set({ UserNotifications: info }),

            UserPrivacy: { visibility: "public" },
            UserchangePrivacy: (info: UserPrivacy) => set({ UserPrivacy: info }),

            SavedJobs: [],

            initialize: (userId) => {
                const currentUserId = get().userId;
                if (currentUserId !== userId) {
                    set({ userId });
                    get().fetchFromFirestore();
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
                    if (result.success && result.storeData?.Profile) {
                        const profileData = result.storeData.Profile;
                        set({
                            UserPersonal_Info: profileData.UserPersonal_Info || {},
                            UserEtude: profileData.UserEtude || [],
                            UserExperience: profileData.UserExperience || [],
                            UserFormation: profileData.UserFormation || [],
                            UserProjets: profileData.UserProjets || [],
                            UserSkills: profileData.UserSkills || [],
                            UserLangues: profileData.UserLangues || [],
                            UserCentresInteret: profileData.UserCentresInteret || [],
                            UserSkillsTech: profileData.UserSkillsTech || [],
                            UserPreferences: profileData.UserPreferences || {
                                positions: [],
                                sectors: [],
                                contractTypes: [],
                                salaryRange: { min: 0, max: 0 },
                                locations: [],
                                availability: "",
                                workMode: [],
                            },
                            UserNotifications: profileData.UserNotifications || [],
                            UserPrivacy: profileData.UserPrivacy || { visibility: "public" },
                            SavedJobs: profileData.SavedJobs || [],
                        });
                    }
                } catch (error) {
                    console.error('❌ [Profile] Firestore error:', error);
                }
            },

            toggleSavedJob: (id) => set((state) => {
                const isSaved = state.SavedJobs.includes(id);
                return {
                    SavedJobs: isSaved
                        ? state.SavedJobs.filter((jobId) => jobId !== id)
                        : [...state.SavedJobs, id]
                };
            }),

            reset: () => {
                set({
                    UserPersonal_Info: {},
                    UserEtude: [],
                    UserExperience: [],
                    UserFormation: [],
                    UserProjets: [],
                    UserSkills: [],
                    UserLangues: [],
                    UserCentresInteret: [],
                    UserSkillsTech: [],
                    UserPreferences: {
                        positions: [],
                        sectors: [],
                        contractTypes: [],
                        salaryRange: { min: 0, max: 0 },
                        locations: [],
                        availability: "",
                        workMode: [],
                    },
                    UserNotifications: [],
                    UserPrivacy: { visibility: "public" },
                    SavedJobs: [],
                });
            },
        }),
        {
            name: 'profile-storage',
            partialize: (state) => ({
                userId: state.userId,
                UserPersonal_Info: state.UserPersonal_Info,
                UserEtude: state.UserEtude,
                UserExperience: state.UserExperience,
                UserFormation: state.UserFormation,
                UserProjets: state.UserProjets,
                UserSkills: state.UserSkills,
                UserLangues: state.UserLangues,
                UserCentresInteret: state.UserCentresInteret,
                UserSkillsTech: state.UserSkillsTech,
                UserPreferences: state.UserPreferences,
                UserNotifications: state.UserNotifications,
                UserPrivacy: state.UserPrivacy,
                SavedJobs: state.SavedJobs,
            }),
        }
    ),
);
