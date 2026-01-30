// Document templates and metadata field definitions

export type MetadataFieldType = "text" | "date" | "select" | "number" | "textarea";

export interface MetadataField {
    name: string;
    label: string;
    type: MetadataFieldType;
    required: boolean;
    placeholder?: string;
    options?: string[]; // For select fields
    helperText?: string;
}

export interface DocumentTemplate {
    id: string;
    name: string;
    description?: string;
    category: string;
    icon?: string;
    metadataFields: MetadataField[];
    required?: boolean; // Whether this document is required for the category
    acceptedFormats?: string[]; // e.g., ['pdf', 'jpg', 'png']
}

// Document Templates by Category

export const IDENTITY_TEMPLATES: DocumentTemplate[] = [
    {
        id: "cni",
        name: "Carte Nationale d'Identité",
        description: "Pièce d'identité nationale",
        category: "identite",
        icon: "🪪",
        required: false,
        acceptedFormats: ['pdf'],
        metadataFields: [
            // {
            //     name: "numero",
            //     label: "Numéro de la CNI",
            //     type: "text",
            //     required: false,
            //     placeholder: "Ex: CNI123456789"
            // },
            {
                name: "dateExpiration",
                label: "Date d'expiration",
                type: "date",
                required: false,
                helperText: "Date de validité de votre CNI"
            }
        ]
    },
    {
        id: "passeport",
        name: "Passeport",
        description: "Document de voyage international",
        category: "identite",
        icon: "🛂",
        acceptedFormats: ['pdf'],
        metadataFields: [
            // {
            //     name: "numero",
            //     label: "Numéro du passeport",
            //     type: "text",
            //     required: false,
            //     placeholder: "Ex: P123456789"
            // },
            // {
            //     name: "pays",
            //     label: "Pays de délivrance",
            //     type: "text",
            //     required: true,
            //     placeholder: "Ex: Burkina Faso"
            // },
            {
                name: "dateExpiration",
                label: "Date d'expiration",
                type: "date",
                required: false
            }
        ]
    },
    {
        id: "acte-naissance",
        name: "Acte de naissance",
        description: "Document attestant de l'identité et de la naissance",
        category: "identite",
        icon: "📜",
        required: false,
        acceptedFormats: ['pdf'],
        metadataFields: [
            // {
            //     name: "lieuNaissance",
            //     label: "Lieu de naissance",
            //     type: "text",
            //     required:false,
            //     placeholder: "Ville et pays de naissance"
            // },
            // {
            //     name: "dateDelivrance",
            //     label: "Date de délivrance",
            //     type: "date",
            //     required: false
            // }
        ]
    },
    {
        id: "certificat-nationalite",
        name: "Certificat de nationalité",
        description: "Attestation de nationalité",
        category: "identite",
        icon: "🏛️",
        acceptedFormats: ['pdf'],
        metadataFields: [
            // {
            //     name: "dateDelivrance",
            //     label: "Date de délivrance",
            //     type: "date",
            //     required:false
            // }
        ]
    },
    {
        id: "permis-conduire",
        name: "Permis de conduire",
        description: "Autorisation de conduire un véhicule",
        category: "identite",
        icon: "🚗",
        acceptedFormats: ['pdf'],
        metadataFields: [
            // {
            //     name: "numero",
            //     label: "Numéro du permis",
            //     type: "text",
            //     required:false
            // },
            {
                name: "categorie",
                label: "Catégorie",
                type: "select",
                required: false,
                options: ["A", "B", "C", "D", "E"]
            },
            {
                name: "dateExpiration",
                label: "Date d'expiration",
                type: "date",
                required: false
            }
        ]
    }
];

export const ACADEMIC_TEMPLATES: DocumentTemplate[] = [
    {
        id: "diplome-bac",
        name: "Diplôme BAC",
        description: "Baccalauréat",
        category: "academique",
        icon: "🎓",
        acceptedFormats: ['pdf'],
        metadataFields: [
            {
                name: "annee",
                label: "Année d'obtention",
                type: "number",
                required: false,
                placeholder: "Ex: 2020"
            },
            {
                name: "mention",
                label: "Mention",
                type: "select",
                required: false,
                options: ["Passable", "Assez bien", "Bien", "Très bien"]
            },
            {
                name: "serie",
                label: "Série",
                type: "text",
                required: false,
                placeholder: "Ex: Série D"
            }
        ]
    },
    {
        id: "licence",
        name: "Licence",
        description: "Diplôme de Licence (Bac+3)",
        category: "academique",
        icon: "📚",
        acceptedFormats: ['pdf'],
        metadataFields: [
            {
                name: "specialite",
                label: "Spécialité",
                type: "text",
                required: false,
                placeholder: "Ex: Informatique"
            },
            {
                name: "institution",
                label: "Institution",
                type: "text",
                required: false,
                placeholder: "Nom de l'université"
            },
            {
                name: "annee",
                label: "Année d'obtention",
                type: "number",
                required: false
            }
        ]
    },
    {
        id: "master",
        name: "Master",
        description: "Diplôme de Master (Bac+5)",
        category: "academique",
        icon: "🎯",
        acceptedFormats: ['pdf'],
        metadataFields: [
            {
                name: "specialite",
                label: "Spécialité",
                type: "text",
                required: false,
                placeholder: "Ex: Génie Logiciel"
            },
            {
                name: "institution",
                label: "Institution",
                type: "text",
                required: false
            },
            {
                name: "annee",
                label: "Année d'obtention",
                type: "number",
                required: false
            }
        ]
    },
    {
        id: "doctorat",
        name: "Doctorat",
        description: "Diplôme de Doctorat (Bac+8)",
        category: "academique",
        icon: "🎓",
        acceptedFormats: ['pdf'],
        metadataFields: [
            {
                name: "specialite",
                label: "Spécialité",
                type: "text",
                required: false
            },
            {
                name: "institution",
                label: "Institution",
                type: "text",
                required: false
            },
            {
                name: "annee",
                label: "Année d'obtention",
                type: "number",
                required: false
            }
        ]
    },
    {
        id: "releve-notes",
        name: "Relevés de notes",
        description: "Résultats académiques",
        category: "academique",
        icon: "📊",
        acceptedFormats: ['pdf'],
        metadataFields: [
            {
                name: "niveau",
                label: "Niveau",
                type: "text",
                required: false,
                placeholder: "Ex: L3, M1, etc."
            },
            {
                name: "annee",
                label: "Année",
                type: "number",
                required: false
            }
        ]
    },
    {
        id: "attestation-formation",
        name: "Attestation de formation",
        description: "Certificat de formation professionnelle",
        category: "academique",
        icon: "📜",
        acceptedFormats: ['pdf'],
        metadataFields: [
            {
                name: "organisme",
                label: "Organisme de formation",
                type: "text",
                required: false
            },
            {
                name: "duree",
                label: "Durée de la formation",
                type: "text",
                required: false,
                placeholder: "Ex: 3 mois, 40 heures"
            },
            {
                name: "dateObtention",
                label: "Date d'obtention",
                type: "date",
                required: false
            }
        ]
    }
];

export const PROFESSIONAL_TEMPLATES: DocumentTemplate[] = [
    {
        id: "cv",
        name: "CV",
        description: "Curriculum Vitae",
        category: "professionnel",
        icon: "📄",
        required: false,
        acceptedFormats: ['pdf'],
        metadataFields: [
            {
                name: "version",
                label: "Version",
                type: "text",
                required: false,
                placeholder: "Ex: 2024, Anglais"
            },
            {
                name: "langue",
                label: "Langue",
                type: "select",
                required: false,
                options: ["Français", "Anglais", "Bilingue"]
            }
        ]
    },
    {
        id: "lettre-motivation",
        name: "Lettre de motivation",
        description: "Lettre de candidature",
        category: "professionnel",
        icon: "✉️",
        acceptedFormats: ['pdf'],
        metadataFields: [
            {
                name: "type",
                label: "Type",
                type: "select",
                required: false,
                options: ["Générique", "Spécifique à une offre"]
            },
            {
                name: "entreprise",
                label: "Entreprise ciblée",
                type: "text",
                required: false,
                placeholder: "Si lettre spécifique"
            }
        ]
    },
    {
        id: "attestation-travail",
        name: "Attestation de travail",
        description: "Document attestant d'une expérience professionnelle",
        category: "professionnel",
        icon: "🏢",
        acceptedFormats: ['pdf'],
        metadataFields: [
            {
                name: "entreprise",
                label: "Nom de l'entreprise",
                type: "text",
                required: false
            },
            {
                name: "poste",
                label: "Poste occupé",
                type: "text",
                required: false
            },
            {
                name: "dateDebut",
                label: "Date de début",
                type: "date",
                required: false
            },
            {
                name: "dateFin",
                label: "Date de fin",
                type: "date",
                required: false
            }
        ]
    },
    {
        id: "certificat-travail",
        name: "Certificat de travail",
        description: "Attestation de fin de contrat",
        category: "professionnel",
        icon: "📋",
        acceptedFormats: ['pdf'],
        metadataFields: [
            {
                name: "entreprise",
                label: "Nom de l'entreprise",
                type: "text",
                required: false
            },
            {
                name: "poste",
                label: "Poste occupé",
                type: "text",
                required: false
            },
            {
                name: "dateDebut",
                label: "Date de début",
                type: "date",
                required: false
            },
            {
                name: "dateFin",
                label: "Date de fin",
                type: "date",
                required: false
            }
        ]
    },
    {
        id: "fiche-paie",
        name: "Fiche de paie",
        description: "Bulletin de salaire",
        category: "professionnel",
        icon: "💰",
        acceptedFormats: ['pdf'],
        metadataFields: [
            {
                name: "mois",
                label: "Mois",
                type: "select",
                required: false,
                options: ["Janvier", "Février", "Mars", "Avril", "Mai", "Juin", "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre"]
            },
            {
                name: "annee",
                label: "Année",
                type: "number",
                required: false
            },
            {
                name: "entreprise",
                label: "Entreprise",
                type: "text",
                required: false
            }
        ]
    },
    {
        id: "portfolio",
        name: "Portfolio",
        description: "Compilation de projets et réalisations",
        category: "professionnel",
        icon: "🎨",
        acceptedFormats: ['pdf'],
        metadataFields: [
            {
                name: "description",
                label: "Description",
                type: "textarea",
                required: false,
                placeholder: "Décrivez le contenu de votre portfolio"
            }
        ]
    }
];

export const OTHER_TEMPLATES: DocumentTemplate[] = [
    {
        id: "casier-judiciaire",
        name: "Casier judiciaire",
        description: "Extrait de casier judiciaire",
        category: "autres",
        icon: "⚖️",
        acceptedFormats: ['pdf'],
        metadataFields: [
            {
                name: "dateDelivrance",
                label: "Date de délivrance",
                type: "date",
                required: false
            },
            {
                name: "dateExpiration",
                label: "Date d'expiration",
                type: "date",
                required: false,
                helperText: "Généralement 3 mois après la délivrance"
            }
        ]
    },
    {
        id: "certificat-residence",
        name: "Certificat de résidence",
        description: "Attestation de domicile",
        category: "autres",
        icon: "🏠",
        acceptedFormats: ['pdf'],
        metadataFields: [
            {
                name: "adresse",
                label: "Adresse",
                type: "textarea",
                required: false,
                placeholder: "Adresse complète"
            },
            {
                name: "dateDelivrance",
                label: "Date de délivrance",
                type: "date",
                required: false
            }
        ]
    },
    {
        id: "photo-identite",
        name: "Photo d'identité",
        description: "Photo format identité",
        category: "autres",
        icon: "📸",
        acceptedFormats: ['pdf'],
        metadataFields: [
            {
                name: "date",
                label: "Date de la photo",
                type: "date",
                required: false
            }
        ]
    },
    {
        id: "certificat-medical",
        name: "Certificat médical",
        description: "Attestation médicale",
        category: "autres",
        icon: "🏥",
        acceptedFormats: ['pdf'],
        metadataFields: [
            {
                name: "type",
                label: "Type de certificat",
                type: "text",
                required: false,
                placeholder: "Ex: Aptitude physique"
            },
            {
                name: "dateDelivrance",
                label: "Date de délivrance",
                type: "date",
                required: false
            },
            {
                name: "validite",
                label: "Durée de validité",
                type: "text",
                required: false,
                placeholder: "Ex: 6 mois"
            }
        ]
    }
];

// Combine all templates
export const ALL_TEMPLATES: DocumentTemplate[] = [
    ...IDENTITY_TEMPLATES,
    ...ACADEMIC_TEMPLATES,
    ...PROFESSIONAL_TEMPLATES,
    ...OTHER_TEMPLATES
];

// Helper functions
export const getTemplatesByCategory = (categoryId: string): DocumentTemplate[] => {
    switch (categoryId) {
        case "identite":
            return IDENTITY_TEMPLATES;
        case "academique":
            return ACADEMIC_TEMPLATES;
        case "professionnel":
            return PROFESSIONAL_TEMPLATES;
        case "autres":
            return OTHER_TEMPLATES;
        default:
            return [];
    }
};

export const getTemplateById = (templateId: string): DocumentTemplate | undefined => {
    return ALL_TEMPLATES.find(t => t.id === templateId);
};

export const getCategoryName = (categoryId: string): string => {
    const names: Record<string, string> = {
        identite: "Documents d'identité",
        academique: "Documents académiques",
        professionnel: "Documents professionnels",
        autres: "Autres documents"
    };
    return names[categoryId] || categoryId;
};
