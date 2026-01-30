
/**
 * Initialise les champs pour le formulaire Etude
 */
import { Etude_Info, experiences, Formation_Info, Projets_Info } from "@/lib/zustand/CV/CVBuildStore";
import { UIFieldConfig } from "./PreConfigTypes";

/**
 * Initialise les champs pour le formulaire Etude
 */
export const initializeEtudeFields = (etudes: Etude_Info = []): UIFieldConfig[] => {

    return etudes.flatMap(etude => [
        {
            id: `Etude_${etude.id}_Diplome`,
            Name: "Diplôme",
            isVariable: false,
            value: "",
        },
        {
            id: `Etude_${etude.id}_Ecole`,
            Name: "École",
            isVariable: false,
            value: "",
        },
        {
            id: `Etude_${etude.id}_Description`,
            Name: "Description",
            isVariable: false,
            value: "",
        },
        {
            id: `Etude_${etude.id}_DateDebut`,
            Name: "Date de début",
            isVariable: false,
            value: "",
        },
        {
            id: `Etude_${etude.id}_DateFin`,
            Name: "Date de fin",
            isVariable: false,
            value: "",
        },
    ]);
};

/**
 * Initialise les champs pour le formulaire Experience
 */
export const initializeExperienceFields = (experiences: experiences = []): UIFieldConfig[] => {
    return experiences.flatMap(exp => [
        {
            id: `Experience_${exp.id}_Poste`,
            Name: "Poste",
            isVariable: false,
            value: "",
        },
        {
            id: `Experience_${exp.id}_Entreprise`,
            Name: "Entreprise",
            isVariable: false,
            value: "",
        },
        {
            id: `Experience_${exp.id}_Description`,
            Name: "Description",
            isVariable: false,
            value: "",
        },
        {
            id: `Experience_${exp.id}_DateDebut`,
            Name: "Date de début",
            isVariable: false,
            value: "",
        },
        {
            id: `Experience_${exp.id}_DateFin`,
            Name: "Date de fin",
            isVariable: false,
            value: "",
        },
    ]);
};

/**
 * Initialise les champs pour le formulaire Formation
 */
export const initializeFormationFields = (formations: Formation_Info = []): UIFieldConfig[] => {
    return formations.flatMap(formation => [
        {
            id: `Formation_${formation.id}_Titre`,
            Name: "Titre de la formation",
            isVariable: false,
            value: "",
        },
        {
            id: `Formation_${formation.id}_Organisme`,
            Name: "Organisme",
            isVariable: false,
            value: "",
        },
        {
            id: `Formation_${formation.id}_Description`,
            Name: "Description",
            isVariable: false,
            value: "",
        },
        {
            id: `Formation_${formation.id}_Date`,
            Name: "Date",
            isVariable: false,
            value: "",
        },
    ]);
};

/**
 * Initialise les champs pour le formulaire Skills
 */
export const initializeSkillsFields = (): UIFieldConfig[] => {
    return [
        {
            id: "Skills_Nom",
            Name: "Nom de la compétence",
            isVariable: false,
            value: "",
        },
        {
            id: "Skills_Niveau",
            Name: "Niveau",
            isVariable: false,
            value: "",
        },
    ];
};

/**
 * Initialise les champs pour le formulaire Langue
 */
export const initializeLangueFields = (): UIFieldConfig[] => {
    return [
        {
            id: "Langue_Nom",
            Name: "Langue",
            isVariable: false,
            value: "",
        },
        {
            id: "Langue_Niveau",
            Name: "Niveau",
            isVariable: false,
            value: "",
        },
    ];
};

/**
 * Initialise les champs pour le formulaire Projets
 */
export const initializeProjetsFields = (projets: Projets_Info = []): UIFieldConfig[] => {
    return projets.flatMap(projet => [
        {
            id: `Projets_${projet.id}_Titre`,
            Name: "Titre du projet",
            isVariable: false,
            value: "",
        },
        {
            id: `Projets_${projet.id}_Description`,
            Name: "Description",
            isVariable: false,
            value: "",
        },
        {
            id: `Projets_${projet.id}_Technologies`,
            Name: "Technologies",
            isVariable: false,
            value: "",
        },
        {
            id: `Projets_${projet.id}_Lien`,
            Name: "Lien",
            isVariable: false,
            value: "",
        },
    ]);
};

/**
 * Initialise les champs pour le formulaire Centre d'intérêt
 */
export const initializeCentreInteretFields = (): UIFieldConfig[] => {
    return [
        {
            id: "CentreInteret_Nom",
            Name: "Centre d'intérêt",
            isVariable: false,
            value: "",
        },
    ];
};

/**
 * Initialise les champs pour le formulaire Informations du Destinataire
 */
export const initializeRecipientFields = (): UIFieldConfig[] => {
    return [
        { id: "Recipient_Nom", Name: "Nom du destinataire", isVariable: false, value: "" },
        { id: "Recipient_Entreprise", Name: "Entreprise", isVariable: false, value: "" },
        { id: "Recipient_Email", Name: "Email", isVariable: false, value: "" },
        { id: "Recipient_Telephone", Name: "Téléphone", isVariable: false, value: "" },
        { id: "Recipient_Adresse", Name: "Adresse", isVariable: false, value: "" },
    ];
};

/**
 * Initialise les champs pour le formulaire Contenu de la Lettre
 */
export const initializeLetterContentFields = (): UIFieldConfig[] => {
    return [
        { id: "Letter_Objet", Name: "Objet", isVariable: false, value: "" },
        { id: "Letter_Salutation", Name: "Salutation", isVariable: false, value: "" },
        { id: "Letter_Introduction", Name: "Introduction", isVariable: false, value: "" },
        { id: "Letter_Motivation", Name: "Motivation", isVariable: false, value: "" },
        { id: "Letter_Competences", Name: "Compétences & Expériences", isVariable: false, value: "" },
        { id: "Letter_ValeurAjoutee", Name: "Valeur Ajoutée", isVariable: false, value: "" },
        { id: "Letter_Conclusion", Name: "Conclusion", isVariable: false, value: "" },
        { id: "Letter_Signature", Name: "Formule de politesse", isVariable: false, value: "" },
    ];
};

/**
 * Initialise les champs pour le formulaire Informations Personnelles
 */
export const initializePersonalInfoFields = (): UIFieldConfig[] => {
    return [
        { id: "Personal_Info_Nom", Name: "Nom", isVariable: false, value: "" },
        { id: "Personal_Info_Prenom", Name: "Prénom", isVariable: false, value: "" },
        { id: "Personal_Info_Profession", Name: "Profession", isVariable: false, value: "" },
        { id: "Personal_Info_Email", Name: "Email", isVariable: false, value: "" },
        { id: "Personal_Info_Description", Name: "Description", isVariable: false, value: "" },
        { id: "Personal_Info_Telephone", Name: "Téléphone", isVariable: false, value: "" },
        { id: "Personal_Info_Adresse", Name: "Adresse", isVariable: false, value: "" },
        { id: "Personal_Info_Age", Name: "Age", isVariable: false, value: "" },
        { id: "Personal_Info_Nationalite", Name: "Nationalité", isVariable: false, value: "" },
    ];
};
