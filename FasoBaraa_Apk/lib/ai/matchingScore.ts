import { UserProfileStore } from "@/app/Candidat/Mon_Profile/_profile/_Core/useProfileStore";
import { jobType } from "@/app/Offres/_Offres/Type";

/**
 * Calcule le score de compatibilité entre une offre et un profil.
 * Algorithme simplifié pour le MVP.
 * 
 * Pondération :
 * - Compétences (40%)
 * - Titre (30%)
 * - Localisation (10%)
 * - Disponibilité/Type (20%)
 * 
 * @param job L'offre d'emploi
 * @param profile Le profil complet du candidat
 * @returns Score entre 0 et 100
 */
export const calculateMatchingScore = (job: jobType, profile: UserProfileStore): number => {
    if (!profile.UserPersonal_Info.nom) {
        // Profil vide ou presque -> score bas
        return 10;
    }

    let score = 0;

    // 1. Compétences (40 points)
    const jobSkills = job.skills || [];
    const userSkills = profile.UserSkills.map(s => (s.text?.value || "").toLowerCase()).filter(Boolean);
    const userTechSkills = profile.UserSkillsTech.map(s => (s.text?.value || "").toLowerCase()).filter(Boolean);
    const allUserSkills = [...userSkills, ...userTechSkills];

    if (jobSkills.length > 0) {
        const matchedSkills = jobSkills.filter(skill =>
            allUserSkills.some(userSkill => userSkill.includes(skill.toLowerCase()) || skill.toLowerCase().includes(userSkill))
        );
        const skillRatio = matchedSkills.length / jobSkills.length;
        score += Math.min(skillRatio * 40, 40);
    } else {
        // Si pas de skills spécifiés dans l'offre, on donne la moyenne si le user a des skills
        if (allUserSkills.length > 0) score += 20;
    }

    // 2. Titre / Mots-clés (30 points)
    // On compare le titre de l'offre avec les préférences de poste du candidat
    const jobTitle = (job.title || "").toLowerCase();
    const desiredPositions = profile.UserPreferences.positions.map(p => p.toLowerCase());

    // Si le titre de l'offre contient un des mots clés des postes recherchés
    const titleMatch = desiredPositions.some(pos => jobTitle.includes(pos) || pos.includes(jobTitle));

    if (titleMatch) {
        score += 30;
    } else {
        // Fallback: check experiences titles
        const expMatch = profile.UserExperience.some(exp =>
            (exp.poste?.value || "").toLowerCase().includes(jobTitle)
        );
        if (expMatch) score += 15;
    }

    // 3. Localisation (10 points)
    const jobLocation = (job.location || "").toLowerCase();
    const preferredLocations = profile.UserPreferences.locations.map(l => l.toLowerCase());

    // Si pas de localisation préférée ou "Remote" et job remote ok
    if (preferredLocations.length === 0 || preferredLocations.includes('tout le burkina') || preferredLocations.includes('monde')) {
        score += 10;
    } else if (preferredLocations.some(loc => jobLocation.includes(loc))) {
        score += 10;
    }

    // 4. Type de contrat (20 points)
    const jobType = (job.type || "").toLowerCase();
    const preferredTypes = profile.UserPreferences.contractTypes.map(t => t.toLowerCase());

    if (preferredTypes.length === 0 || preferredTypes.some(t => jobType.includes(t))) {
        score += 20;
    }

    return Math.round(score);
};

export const getScoreColor = (score: number) => {
    if (score >= 75) return "text-green-600 bg-green-50 border-green-200";
    if (score >= 50) return "text-orange-600 bg-orange-50 border-orange-200";
    return "text-red-600 bg-red-50 border-red-200";
};

export type MatchAnalysis = {
    strengths: string[];
    gaps: string[];
};

export const analyzeMatch = (job: jobType, profile: UserProfileStore): MatchAnalysis => {
    const strengths: string[] = [];
    const gaps: string[] = [];

    // 1. Compétences
    const jobSkills = job.skills || [];
    const userSkills = profile.UserSkills.map(s => (s.text?.value || "").toLowerCase()).filter(Boolean);
    const userTechSkills = profile.UserSkillsTech.map(s => (s.text?.value || "").toLowerCase()).filter(Boolean);
    const allUserSkills = [...userSkills, ...userTechSkills];

    if (jobSkills.length > 0) {
        const matchedSkills = jobSkills.filter(skill =>
            allUserSkills.some(userSkill => userSkill.includes(skill.toLowerCase()) || skill.toLowerCase().includes(userSkill))
        );
        const missingSkills = jobSkills.filter(skill =>
            !allUserSkills.some(userSkill => userSkill.includes(skill.toLowerCase()) || skill.toLowerCase().includes(userSkill))
        );

        if (matchedSkills.length > 0) strengths.push(`${matchedSkills.length} compétence(s) clé(s) : ${matchedSkills.slice(0, 3).join(', ')}`);
        if (missingSkills.length > 0) gaps.push(`Compétences manquantes : ${missingSkills.slice(0, 3).join(', ')}`);
    }

    // 2. Titre / Poste
    const jobTitle = (job.title || "").toLowerCase();
    const desiredPositions = profile.UserPreferences.positions.map(p => p.toLowerCase());
    const titleMatch = desiredPositions.some(pos => jobTitle.includes(pos) || pos.includes(jobTitle));

    if (titleMatch) {
        strengths.push("Titre du poste recherché correspondant");
    } else {
        const expMatch = profile.UserExperience.some(exp =>
            (exp.poste?.value || "").toLowerCase().includes(jobTitle)
        );
        if (expMatch) strengths.push("Expérience pertinente pour ce poste");
        else gaps.push("Titre de poste non listé dans vos préférences");
    }

    // 3. Localisation
    const jobLocation = (job.location || "").toLowerCase();
    const preferredLocations = profile.UserPreferences.locations.map(l => l.toLowerCase());

    if (preferredLocations.length > 0 && !preferredLocations.includes('tout le burkina') && !preferredLocations.includes('monde')) {
        if (preferredLocations.some(loc => jobLocation.includes(loc))) {
            strengths.push(`Localisation idéale (${job.location})`);
        } else {
            gaps.push(`Localisation hors préférences (${job.location})`);
        }
    }

    // 4. Type de contrat
    const jobType = (job.type || "").toLowerCase();
    const preferredTypes = profile.UserPreferences.contractTypes.map(t => t.toLowerCase());

    if (preferredTypes.length > 0) {
        if (preferredTypes.some(t => jobType.includes(t))) {
            strengths.push(`Type de contrat recherché (${job.type})`);
        } else {
            gaps.push("Type de contrat ne correspondant pas à vos critères");
        }
    }

    return { strengths, gaps };
};
