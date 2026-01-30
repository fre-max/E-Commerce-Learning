import { Briefcase, Building2, Mail, User } from "lucide-react";

// Types pour les Email Templates (réutilise la même structure que LetterTemplate)
export interface EmailTemplate {
    id: string;
    name: string;
    description: string;
    icon: React.ReactNode;
    color: string;
    gradient: string;
    fields: EmailField[];
    preview: string;
    designation: string;
    src: string;
}

export interface EmailField {
    id: string;
    label: string;
    type: "text" | "textarea" | "email";
    placeholder: string;
    required: boolean;
    icon?: React.ReactNode;
}

// Templates d'emails
export const emailTemplates: EmailTemplate[] = [
    {
        id: "mail_1",
        name: "Mail_1",
        description: "Email professionnel avec design indigo et photo de profil",
        icon: <Mail className="w-6 h-6" />,
        color: "indigo",
        gradient: "from-indigo-600 to-purple-600",
        preview: "Design élégant avec photo de profil, informations de contact avec icônes, et contenu de lettre bien structuré",
        designation: "Email Professionnel Indigo",
        src: "/Images/mail-1-indigo.png",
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
                label: "Objet de l'email",
                type: "text",
                placeholder: "Objet de votre message...",
                required: true
            },
            {
                id: "introduction",
                label: "Introduction",
                type: "textarea",
                placeholder: "Pourquoi vous écrivez cet email...",
                required: true
            },
            {
                id: "contenu",
                label: "Contenu principal",
                type: "textarea",
                placeholder: "Le corps de votre message...",
                required: true
            },
            {
                id: "conclusion",
                label: "Conclusion",
                type: "textarea",
                placeholder: "Conclusion et formule de politesse...",
                required: true
            }
        ]
    },
    {
        id: "mail_2",
        name: "Mail_2",
        description: "Email professionnel avec design indigo et photo de profil",
        icon: <Mail className="w-6 h-6" />,
        color: "indigo",
        gradient: "from-indigo-600 to-purple-600",
        preview: "Design élégant avec photo de profil, informations de contact avec icônes, et contenu de lettre bien structuré",
        designation: "Email Professionnel Indigo",
        src: "/Images/mail-1-indigo.png",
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
                label: "Objet de l'email",
                type: "text",
                placeholder: "Objet de votre message...",
                required: true
            },
            {
                id: "introduction",
                label: "Introduction",
                type: "textarea",
                placeholder: "Pourquoi vous écrivez cet email...",
                required: true
            },
            {
                id: "contenu",
                label: "Contenu principal",
                type: "textarea",
                placeholder: "Le corps de votre message...",
                required: true
            },
            {
                id: "conclusion",
                label: "Conclusion",
                type: "textarea",
                placeholder: "Conclusion et formule de politesse...",
                required: true
            }
        ]
    },
    {
        id: "mail_3",
        name: "Mail_3",
        description: "Email professionnel avec design indigo et photo de profil",
        icon: <Mail className="w-6 h-6" />,
        color: "indigo",
        gradient: "from-indigo-600 to-purple-600",
        preview: "Design élégant avec photo de profil, informations de contact avec icônes, et contenu de lettre bien structuré",
        designation: "Email Professionnel Indigo",
        src: "/Images/mail-1-indigo.png",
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
                label: "Objet de l'email",
                type: "text",
                placeholder: "Objet de votre message...",
                required: true
            },
            {
                id: "introduction",
                label: "Introduction",
                type: "textarea",
                placeholder: "Pourquoi vous écrivez cet email...",
                required: true
            },
            {
                id: "contenu",
                label: "Contenu principal",
                type: "textarea",
                placeholder: "Le corps de votre message...",
                required: true
            },
            {
                id: "conclusion",
                label: "Conclusion",
                type: "textarea",
                placeholder: "Conclusion et formule de politesse...",
                required: true
            }
        ]
    },
    {
        id: "mail_4",
        name: "Mail_4",
        description: "Email professionnel avec design indigo et photo de profil",
        icon: <Mail className="w-6 h-6" />,
        color: "indigo",
        gradient: "from-indigo-600 to-purple-600",
        preview: "Design élégant avec photo de profil, informations de contact avec icônes, et contenu de lettre bien structuré",
        designation: "Email Professionnel Indigo",
        src: "/Images/mail-1-indigo.png",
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
                label: "Objet de l'email",
                type: "text",
                placeholder: "Objet de votre message...",
                required: true
            },
            {
                id: "introduction",
                label: "Introduction",
                type: "textarea",
                placeholder: "Pourquoi vous écrivez cet email...",
                required: true
            },
            {
                id: "contenu",
                label: "Contenu principal",
                type: "textarea",
                placeholder: "Le corps de votre message...",
                required: true
            },
            {
                id: "conclusion",
                label: "Conclusion",
                type: "textarea",
                placeholder: "Conclusion et formule de politesse...",
                required: true
            }
        ]
    }
];
