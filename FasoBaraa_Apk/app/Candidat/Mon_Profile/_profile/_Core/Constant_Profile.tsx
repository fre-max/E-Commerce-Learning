"use client";

/**
 * Configuration de style pour les éléments du profil (utilisé pour l'export CV).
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
 * Informations personnelles du candidat.
 */
export type Personal_Info = {
    prenom?: { value: string; style?: StyleConfig };
    nom?: { value: string; style?: StyleConfig };
    profession?: { value: string; style?: StyleConfig };
    description?: { value: string; style?: StyleConfig };
    age?: { value: string; style?: StyleConfig };
    nationalité?: { value: string; style?: StyleConfig };
    email?: { value: string; style?: StyleConfig };
    telephone?: { value: string; style?: StyleConfig };
    adresse?: { value: string; style?: StyleConfig };
    signature?: { value: string; style?: StyleConfig };
    photoProfil?: { value: string | File | null; style?: StyleConfig };
    objective?: { value: string; style?: StyleConfig };
    strengths?: string[];
};

/**
 * Études et diplômes.
 */
export type Etude_Info = Array<{
    id?: string;
    diplome?: { value: string; style?: StyleConfig };
    ecole?: { value: string; style?: StyleConfig };
    dateDebut?: { value: string; style?: StyleConfig };
    dateFin?: { value: string; style?: StyleConfig };
    description?: { value: string; style?: StyleConfig };
}>;

/**
 * Expériences professionnelles.
 */
export type Experience_Info = Array<{
    id?: string;
    poste?: { value: string; style?: StyleConfig };
    entreprise?: { value: string; style?: StyleConfig };
    dateDebut?: { value: string; style?: StyleConfig };
    dateFin?: { value: string; style?: StyleConfig };
    description?: { value: string; style?: StyleConfig };
}>;

/**
 * Formations et certifications.
 */
export type Formation_Info = Array<{
    id?: string;
    nom?: { value: string; style?: StyleConfig };
    structure?: { value: string; style?: StyleConfig };
    dateDebut?: { value: string; style?: StyleConfig };
    dateFin?: { value: string; style?: StyleConfig };
    description?: { value: string; style?: StyleConfig };
}>;

/**
 * Projets réalisés.
 */
export type Projets_Info = Array<{
    id?: string;
    titre?: { value: string; style?: StyleConfig };
    description?: { value: string; style?: StyleConfig };
    lien?: { value: string; style?: StyleConfig };
}>;

/**
 * Compétences techniques ou soft skills.
 */
export type Competence = Array<{
    id: string;
    text?: { value: string; style?: StyleConfig };
    rate?: number;
}>;

/**
 * Langues parlées.
 */
export type Langue_Info = Array<{
    id: string;
    text: { value: string; style?: StyleConfig };
    rate?: number;
    index?: number;
}>;

/**
 * Centres d'intérêt.
 */
export type Interet_Info = Array<{
    id: string;
    text: { value: string; style?: StyleConfig };
}>;

/**
 * Préférences de recherche d'emploi.
 */
export type UserPreferences = {
    positions: string[];
    sectors: string[];
    contractTypes: string[];
    salaryRange: { min: number; max: number };
    locations: string[];
    availability: string;
    workMode: string[];
};

/**
 * Préférences de notification.
 */
export type UserNotifications = Array<{
    id: string;
    label: string;
    enabled: boolean;
}>;

/**
 * Paramètres de confidentialité.
 */
export type UserPrivacy = {
    visibility: "public" | "semi-private" | "private";
};

/**
 * Valeurs par défaut pour l'affichage conditionnel quand le profil est vide.
 */
export const DEFAULT_LABELS = {
    nom: "Nom",
    prenom: "Prénom",
    profession: "Votre profession",
    nationalite: "Nationalité",
    email: "email@exemple.com",
    telephone: "+226 XX XX XX XX",
    description: "Décrivez-vous brièvement ici...",
    objective: "Quel est votre objectif professionnel ?",
    adresse: "Votre adresse",
    age: "Votre âge",
};
