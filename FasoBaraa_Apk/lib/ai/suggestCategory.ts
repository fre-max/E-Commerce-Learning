// Fonction utilitaire pour suggérer une catégorie de document basée sur le nom du fichier
// Utilise une analyse par mots-clés avec fallback vers l'AI si nécessaire

/**
 * Catégories de documents disponibles
 */
export type DocumentCategory = 'identite' | 'academique' | 'professionnel' | 'autres';

/**
 * Mots-clés associés à chaque catégorie
 * Utilisés pour la détection rapide basée sur le nom de fichier
 */
const CATEGORY_KEYWORDS: Record<DocumentCategory, string[]> = {
    academique: [
        'diplome', 'diplôme', 'bac', 'licence', 'master', 'doctorat',
        'releve', 'relevé', 'notes', 'bulletin', 'attestation formation',
        'certificat formation', 'formation', 'université', 'universite',
        'ecole', 'école', 'etudes', 'études'
    ],
    identite: [
        'cni', 'carte identite', 'carte identité', 'passeport',
        'permis', 'acte naissance', 'certificat nationalite',
        'certificat nationalité', 'identite', 'identité'
    ],
    professionnel: [
        'cv', 'curriculum', 'lettre motivation', 'lettre de motivation',
        'attestation travail', 'certificat travail', 'fiche paie',
        'fiche de paie', 'bulletin salaire', 'portfolio', 'experience',
        'expérience', 'emploi', 'contrat'
    ],
    autres: [
        'casier', 'judiciaire', 'residence', 'résidence', 'domicile',
        'photo identite', 'photo identité', 'certificat medical',
        'certificat médical', 'medical', 'médical'
    ]
};

/**
 * Normalise une chaîne pour la comparaison
 * Supprime les accents, met en minuscules et retire les caractères spéciaux
 */
function normalizeString(str: string): string {
    return str
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '') // Supprime les accents
        .replace(/[^a-z0-9\s]/g, ' ') // Remplace les caractères spéciaux par des espaces
        .replace(/\s+/g, ' ') // Normalise les espaces multiples
        .trim();
}

/**
 * Calcule un score de correspondance entre le nom de fichier et une catégorie
 * Plus le score est élevé, plus la catégorie est pertinente
 */
function calculateCategoryScore(filename: string, category: DocumentCategory): number {
    const normalizedFilename = normalizeString(filename);
    const keywords = CATEGORY_KEYWORDS[category];

    let score = 0;

    for (const keyword of keywords) {
        const normalizedKeyword = normalizeString(keyword);

        // Correspondance exacte du mot-clé
        if (normalizedFilename.includes(normalizedKeyword)) {
            score += 10;
        }

        // Correspondance partielle (mots individuels)
        const filenameWords = normalizedFilename.split(' ');
        const keywordWords = normalizedKeyword.split(' ');

        for (const keywordWord of keywordWords) {
            if (filenameWords.some(word => word.includes(keywordWord) || keywordWord.includes(word))) {
                score += 3;
            }
        }
    }

    return score;
}

/**
 * Suggère une catégorie pour un document basée sur son nom de fichier
 * 
 * @param filename - Nom du fichier (avec ou sans extension)
 * @returns La catégorie suggérée ou null si aucune correspondance claire
 * 
 * Exemple :
 * suggestCategory('diplome_bac.pdf') // => 'academique'
 * suggestCategory('cv_2024.pdf') // => 'professionnel'
 * suggestCategory('passeport.pdf') // => 'identite'
 */
export function suggestCategory(filename: string): DocumentCategory | null {
    // Retire l'extension du fichier
    const nameWithoutExt = filename.replace(/\.[^/.]+$/, '');

    // Calcule les scores pour chaque catégorie
    const scores: Record<DocumentCategory, number> = {
        academique: calculateCategoryScore(nameWithoutExt, 'academique'),
        identite: calculateCategoryScore(nameWithoutExt, 'identite'),
        professionnel: calculateCategoryScore(nameWithoutExt, 'professionnel'),
        autres: calculateCategoryScore(nameWithoutExt, 'autres')
    };

    // Trouve la catégorie avec le score le plus élevé
    const categories = Object.keys(scores) as DocumentCategory[];
    const bestCategory = categories.reduce((best, current) =>
        scores[current] > scores[best] ? current : best
    );

    // Retourne la catégorie seulement si le score est significatif (> 5)
    // Sinon, retourne null pour indiquer qu'aucune suggestion claire n'est disponible
    return scores[bestCategory] > 5 ? bestCategory : null;
}

/**
 * Obtient le nom lisible d'une catégorie
 */
export function getCategoryDisplayName(category: DocumentCategory): string {
    const names: Record<DocumentCategory, string> = {
        identite: "Documents d'identité",
        academique: "Documents académiques",
        professionnel: "Documents professionnels",
        autres: "Autres documents"
    };
    return names[category];
}
