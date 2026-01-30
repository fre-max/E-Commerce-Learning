import { Briefcase, Building2, Mail, Sparkles, User } from "lucide-react";

// Types pour les Letter Templates
export interface LetterTemplate {
    id: string;
    name: string;
    description: string;
    icon: React.ReactNode;
    color: string;
    gradient: string;
    fields: LetterField[];
    preview: string;
    designation: string;
    src: string;
    category?: string;
}

export interface LetterField {
    id: string;
    label: string;
    type: "text" | "textarea" | "email";
    placeholder: string;
    required: boolean;
    icon?: React.ReactNode;
}

// Templates de lettres de motivation
export const letterTemplates: LetterTemplate[] = [
    {
        id: "lettre_1",
        name: "Lettre_1",
        description: "Lettre de motivation moderne avec design rouge et forme décorative",
        icon: <Mail className="w-6 h-6" />,
        color: "red",
        gradient: "from-red-600 to-red-400",
        preview: "Design moderne avec forme décorative rouge, layout épuré avec header et informations du candidat et destinataire bien structurées",
        designation: "Lettre Moderne Rouge",
        src: "/Images/lettre-1-red.png",
        fields: [
            {
                id: "prenom",
                label: "Prénom",
                type: "text",
                placeholder: "Votre prénom",
                required: true,
                icon: <User className="w-4 h-4" />
            },
            {
                id: "nom",
                label: "Nom",
                type: "text",
                placeholder: "Votre nom",
                required: true,
                icon: <User className="w-4 h-4" />
            },
            {
                id: "profession",
                label: "Profession",
                type: "text",
                placeholder: "Votre profession",
                required: true,
                icon: <Briefcase className="w-4 h-4" />
            },
            {
                id: "email",
                label: "Email",
                type: "email",
                placeholder: "votre.email@exemple.com",
                required: true
            },
            {
                id: "telephone",
                label: "Téléphone",
                type: "text",
                placeholder: "+33 6 12 34 56 78",
                required: true
            },
            {
                id: "adresse",
                label: "Adresse",
                type: "text",
                placeholder: "Votre adresse",
                required: true
            },
            {
                id: "entreprise",
                label: "Entreprise destinataire",
                type: "text",
                placeholder: "Nom de l'entreprise",
                required: true,
                icon: <Building2 className="w-4 h-4" />
            },
            {
                id: "objet",
                label: "Objet de la lettre",
                type: "text",
                placeholder: "Candidature au poste de...",
                required: true
            },
            {
                id: "introduction",
                label: "Introduction",
                type: "textarea",
                placeholder: "Pourquoi vous écrivez cette lettre...",
                required: true
            },
            {
                id: "motivation",
                label: "Motivation",
                type: "textarea",
                placeholder: "Pourquoi cette entreprise/poste vous intéresse...",
                required: true
            },
            {
                id: "competences",
                label: "Compétences",
                type: "textarea",
                placeholder: "Vos compétences et expériences pertinentes...",
                required: true
            },
            {
                id: "valeurAjoutee",
                label: "Valeur Ajoutée",
                type: "textarea",
                placeholder: "Ce que vous pouvez apporter à l'entreprise...",
                required: true
            },
            {
                id: "conclusion",
                label: "Conclusion",
                type: "textarea",
                placeholder: "Conclusion et disponibilité...",
                required: true
            }
        ]
    },
    {
        id: "lettre_2",
        name: "Lettre_2",
        description: "Lettre créative avec design bleu-indigo-violet et cartes d'information",
        icon: <Sparkles className="w-6 h-6" />,
        color: "indigo",
        gradient: "from-blue-600 via-indigo-600 to-purple-600",
        preview: "Design créatif avec header gradient coloré, cartes d'information pour candidat et entreprise, section objet mise en valeur",
        designation: "Lettre Créative Gradient",
        src: "/Images/lettre-2-creative.png",
        fields: [
            {
                id: "prenom",
                label: "Prénom",
                type: "text",
                placeholder: "Votre prénom",
                required: true,
                icon: <User className="w-4 h-4" />
            },
            {
                id: "nom",
                label: "Nom",
                type: "text",
                placeholder: "Votre nom",
                required: true,
                icon: <User className="w-4 h-4" />
            },
            {
                id: "profession",
                label: "Profession",
                type: "text",
                placeholder: "Votre profession",
                required: true,
                icon: <Briefcase className="w-4 h-4" />
            },
            {
                id: "email",
                label: "Email",
                type: "email",
                placeholder: "votre.email@exemple.com",
                required: true
            },
            {
                id: "telephone",
                label: "Téléphone",
                type: "text",
                placeholder: "+33 6 12 34 56 78",
                required: true
            },
            {
                id: "adresse",
                label: "Adresse",
                type: "text",
                placeholder: "Votre adresse",
                required: true
            },
            {
                id: "entreprise",
                label: "Entreprise destinataire",
                type: "text",
                placeholder: "Nom de l'entreprise",
                required: true,
                icon: <Building2 className="w-4 h-4" />
            },
            {
                id: "objet",
                label: "Objet de la lettre",
                type: "text",
                placeholder: "Candidature au poste de...",
                required: true
            },
            {
                id: "introduction",
                label: "Introduction",
                type: "textarea",
                placeholder: "Pourquoi vous écrivez cette lettre...",
                required: true
            },
            {
                id: "motivation",
                label: "Motivation",
                type: "textarea",
                placeholder: "Pourquoi cette entreprise/poste vous intéresse...",
                required: true
            },
            {
                id: "competences",
                label: "Compétences",
                type: "textarea",
                placeholder: "Vos compétences et expériences pertinentes...",
                required: true
            },
            {
                id: "valeurAjoutee",
                label: "Valeur Ajoutée",
                type: "textarea",
                placeholder: "Ce que vous pouvez apporter à l'entreprise...",
                required: true
            },
            {
                id: "conclusion",
                label: "Conclusion",
                type: "textarea",
                placeholder: "Conclusion et disponibilité...",
                required: true
            }
        ]
    },
    {
        id: "lettre_3",
        name: "Lettre_3",
        description: "Lettre avec design indigo et photo de profil centrale",
        icon: <User className="w-6 h-6" />,
        color: "indigo",
        gradient: "from-indigo-500 to-indigo-600",
        preview: "Design élégant avec photo de profil centrale, blobs décoratifs indigo, contact avec icônes, parfait pour une présentation personnalisée",
        designation: "Lettre Photo Profil",
        src: "/Images/lettre-3-profile.png",
        fields: [
            {
                id: "prenom",
                label: "Prénom",
                type: "text",
                placeholder: "Votre prénom",
                required: true,
                icon: <User className="w-4 h-4" />
            },
            {
                id: "nom",
                label: "Nom",
                type: "text",
                placeholder: "Votre nom",
                required: true,
                icon: <User className="w-4 h-4" />
            },
            {
                id: "profession",
                label: "Profession",
                type: "text",
                placeholder: "Votre profession",
                required: true,
                icon: <Briefcase className="w-4 h-4" />
            },
            {
                id: "email",
                label: "Email",
                type: "email",
                placeholder: "votre.email@exemple.com",
                required: true
            },
            {
                id: "telephone",
                label: "Téléphone",
                type: "text",
                placeholder: "+33 6 12 34 56 78",
                required: true
            },
            {
                id: "adresse",
                label: "Adresse",
                type: "text",
                placeholder: "Votre adresse",
                required: true
            },
            {
                id: "photoProfil",
                label: "Photo de profil",
                type: "text",
                placeholder: "URL de votre photo",
                required: false
            },
            {
                id: "entreprise",
                label: "Entreprise destinataire",
                type: "text",
                placeholder: "Nom de l'entreprise",
                required: true,
                icon: <Building2 className="w-4 h-4" />
            },
            {
                id: "objet",
                label: "Objet de la lettre",
                type: "text",
                placeholder: "Candidature au poste de...",
                required: true
            },
            {
                id: "introduction",
                label: "Introduction",
                type: "textarea",
                placeholder: "Pourquoi vous écrivez cette lettre...",
                required: true
            },
            {
                id: "motivation",
                label: "Motivation",
                type: "textarea",
                placeholder: "Pourquoi cette entreprise/poste vous intéresse...",
                required: true
            },
            {
                id: "competences",
                label: "Compétences",
                type: "textarea",
                placeholder: "Vos compétences et expériences pertinentes...",
                required: true
            },
            {
                id: "valeurAjoutee",
                label: "Valeur Ajoutée",
                type: "textarea",
                placeholder: "Ce que vous pouvez apporter à l'entreprise...",
                required: true
            },
            {
                id: "conclusion",
                label: "Conclusion",
                type: "textarea",
                placeholder: "Conclusion et disponibilité...",
                required: true
            }
        ]
    }
];
