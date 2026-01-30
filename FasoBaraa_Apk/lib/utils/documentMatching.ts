import { Document } from "@/app/Candidat/Mes_Documents/_Documents/_Core/useDocumentStore";

/**
 * Type mapping pour les documents requis
 */
const documentTypeMapping: Record<string, string[]> = {
    "CV": ["cv", "curriculum", "resume", "curriculum vitae", "profil"],
    "Lettre de motivation": ["lettre", "motivation", "cover letter", "lm", "cover"],
    "Cover Letter": ["lettre", "motivation", "cover letter", "lm", "cover"],
    "Diplôme": ["diplome", "diplôme", "degree", "certificat", "bac", "licence", "master", "doctorat"],
    "Attestation": ["attestation", "certificate", "certification", "preuve"],
    "Passeport": ["passeport", "passport", "voyage"],
    "Carte d'identité": ["identite", "identité", "cni", "id card", "carte nationale"],
    "CNI": ["identite", "identité", "cni", "id card", "carte nationale"],
    "Permis de conduire": ["permis", "conduire", "driver", "license", "permis b"],
    "Permis de travail": ["permis", "travail", "work permit", "autorisation"],
    "Casier judiciaire": ["casier", "judiciaire", "record", "police"],
    "Relevé de notes": ["notes", "relevé", "transcript", "bulletin"],
};

/**
 * Trouve le meilleur document correspondant pour un type requis
 */
export function findBestMatchingDocument(
    requiredType: string,
    internalDocuments: Document[]
): Document | null {
    console.log("🔍 [MATCHING] Recherche pour:", requiredType);
    console.log("📚 [MATCHING] Documents disponibles:", internalDocuments.length);

    if (internalDocuments.length === 0) {
        console.log("❌ [MATCHING] Aucun document interne disponible");
        return null;
    }

    // Priorité 1: Match exact par templateId ou nom
    console.log("🎯 [MATCHING] Priorité 1: Match exact par templateId/nom");
    const exactMatch = internalDocuments.find((doc) => {
        const docNameLower = doc.name.toLowerCase();
        const requiredTypeLower = requiredType.toLowerCase();

        console.log(`  - Vérification: "${doc.name}"`);

        // Check templateId
        if (doc.templateId?.toLowerCase().includes(requiredTypeLower)) {
            console.log(`    ✅ Match templateId: ${doc.templateId}`);
            return true;
        }

        // Check exact name match
        if (docNameLower.includes(requiredTypeLower)) {
            console.log(`    ✅ Match nom: ${doc.name}`);
            return true;
        }

        return false;
    });

    if (exactMatch) {
        console.log("✅ [MATCHING] Match exact trouvé:", exactMatch.name);
        return exactMatch;
    }

    // Priorité 2: Match par mots-clés
    const keywords = documentTypeMapping[requiredType] || [];
    console.log("🔑 [MATCHING] Priorité 2: Match par mots-clés:", keywords);

    const keywordMatch = internalDocuments.find((doc) => {
        const docNameLower = doc.name.toLowerCase();
        const matchedKeyword = keywords.find((keyword) => docNameLower.includes(keyword));

        if (matchedKeyword) {
            console.log(`  ✅ Match mot-clé "${matchedKeyword}" pour: ${doc.name}`);
            return true;
        }
        return false;
    });

    if (keywordMatch) {
        console.log("✅ [MATCHING] Match par mot-clé trouvé:", keywordMatch.name);
        return keywordMatch;
    }

    // Priorité 3: Match par catégorie
    const categoryMap: Record<string, string> = {
        "CV": "professionnel",
        "Lettre de motivation": "professionnel",
        "Cover Letter": "professionnel",
        "Diplôme": "academique",
        "Attestation": "academique",
        "Passeport": "identite",
        "Carte d'identité": "identite",
        "CNI": "identite",
        "Permis de conduire": "identite",
        "Permis de travail": "identite",
    };

    const expectedCategory = categoryMap[requiredType];
    console.log("📁 [MATCHING] Priorité 3: Match par catégorie:", expectedCategory);

    if (expectedCategory) {
        const categoryMatches = internalDocuments.filter(
            (doc) => {
                const matches = doc.category === expectedCategory;
                if (matches) {
                    console.log(`  ✅ Catégorie match: ${doc.name} (${doc.category})`);
                }
                return matches;
            }
        );

        if (categoryMatches.length > 0) {
            console.log(`📊 [MATCHING] ${categoryMatches.length} document(s) dans la catégorie`);
            // Retourner le plus récent
            const sorted = categoryMatches.sort((a, b) => {
                const dateA = new Date(a.date).getTime();
                const dateB = new Date(b.date).getTime();
                return dateB - dateA;
            });
            console.log("✅ [MATCHING] Plus récent sélectionné:", sorted[0].name);
            return sorted[0];
        }
    }

    console.log("❌ [MATCHING] Aucun match trouvé pour:", requiredType);
    return null;
}

/**
 * Compte combien de documents peuvent être auto-remplis
 */
export function countAvailableDocuments(
    requiredTypes: string[],
    internalDocuments: Document[]
): number {
    console.log("📊 [COUNT] Types requis:", requiredTypes);
    console.log("📚 [COUNT] Documents internes:", internalDocuments.length);

    const count = requiredTypes.filter((type) => {
        const found = findBestMatchingDocument(type, internalDocuments) !== null;
        console.log(`  ${found ? '✅' : '❌'} ${type}`);
        return found;
    }).length;

    console.log(`🎯 [COUNT] Total disponible: ${count}/${requiredTypes.length}`);
    return count;
}


