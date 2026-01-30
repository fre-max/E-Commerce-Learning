
export const DefaultValue = {
    UserPersonal_Info: {
        prenom: { value: "Abdoulaye" },
        nom: { value: "Kaboré" },
        age: { value: "27 ans" },
        nationalité: { value: "Burkinabè" },
        email: { value: "abdoulaye.kabore@example.com" },
        telephone: { value: "+226 00 00 00 00" },
        adresse: { value: "Ouagadougou, Burkina Faso" },
        objective: { value: "" },
        strengths: []
    },

    UserEtude: [
        {
            id: "etude_1",
            diplome: { value: "Licence en Informatique" },
            ecole: { value: "Université Joseph Ki-Zerbo" },
            dateDebut: { value: "2018" },
            dateFin: { value: "2021" },
            description: {
                value:
                    "Formation en informatique générale : développement web, base de données, réseaux et algorithmique."
            }
        },
        {
            id: "etude_2",
            diplome: { value: "Baccalauréat Série D" },
            ecole: { value: "Lycée Philippe Zinda Kabore" },
            dateDebut: { value: "2015" },
            dateFin: { value: "2018" },
            description: {
                value:
                    "Enseignement secondaire scientifique axé sur les mathématiques et les sciences naturelles."
            }
        }
    ],

    UserExperience: [
        {
            id: "exp_1",
            poste: { value: "Assistant Informatique" },
            entreprise: { value: "Société Burkinabè des Télécommunications" },
            dateDebut: { value: "2022" },
            dateFin: { value: "2024" },
            description: {
                value:
                    "Support technique, maintenance des équipements, gestion du parc informatique, installation de logiciels."
            }
        },
        {
            id: "exp_2",
            poste: { value: "Stagiaire Développeur Web" },
            entreprise: { value: "Agence Digitale FasoTech" },
            dateDebut: { value: "2021" },
            dateFin: { value: "2022" },
            description: {
                value:
                    "Développement de sites web sous React & Laravel, optimisation SEO, intégration UI."
            }
        }
    ],

    UserFormation: [
        {
            id: "form_1",
            nom: { value: "Formation Développement Web" },
            structure: { value: "Simplon Burkina Faso" },
            dateDebut: { value: "2023" },
            dateFin: { value: "2023" },
            description: {
                value:
                    "Développement d’applications modernes avec JavaScript, React et Node.js."
            }
        },
        {
            id: "form_2",
            nom: { value: "Certification Réseau Informatique" },
            structure: { value: "Centre National de l’Informatique (CNI)" },
            dateDebut: { value: "2022" },
            dateFin: { value: "2022" },
            description: {
                value:
                    "Base des réseaux, configuration des routeurs, sécurité réseau."
            }
        }
    ],

    UserProjets: [
        {
            id: "proj_1",
            titre: { value: "Plateforme de gestion scolaire" },
            description: {
                value:
                    "Développement d’une application permettant aux écoles de gérer les élèves, notes et emplois du temps.",
                lien: { value: "" }
            }
        },
        {
            id: "proj_2",
            titre: { value: "Site vitrine pour une PME locale" },
            description: {
                value:
                    "Création d’un site professionnel responsive pour une entreprise burkinabè de prestation de services.",
                lien: { value: "" }
            }
        }
    ],

    UserSkills: [
        { id: "sk1", text: { value: "Travail en équipe" }, rate: 5 },
        { id: "sk2", text: { value: "Gestion du temps" }, rate: 4 },
        { id: "sk3", text: { value: "Adaptabilité" }, rate: 4 },
        { id: "sk4", text: { value: "Esprit d’initiative" }, rate: 5 }
    ],

    UserLangues: [
        { id: "lg1", text: { value: "Français" }, rate: 5 },
        { id: "lg2", text: { value: "Anglais" }, rate: 3 },
        { id: "lg3", text: { value: "Mooré" }, rate: 5 }
    ],

    UserCentresInteret: [
        { id: "ci1", text: { value: "Sport (football)" }, rate: 4 },
        { id: "ci2", text: { value: "Lecture" }, rate: 4 },
        { id: "ci3", text: { value: "Technologies numériques" }, rate: 5 },
        { id: "ci4", text: { value: "Musique" }, rate: 4 }
    ],

    UserSkillsTech: [
        { id: "tech1", text: { value: "React.js" }, rate: 4 },
        { id: "tech2", text: { value: "JavaScript" }, rate: 4 },
        { id: "tech3", text: { value: "HTML / CSS" }, rate: 5 },
        { id: "tech4", text: { value: "Git & GitHub" }, rate: 4 }
    ]
};

////////////////////////////////////////////////CV Templates Section//////////////////////////////////////////
import { Briefcase, Building2, FileText, GraduationCap, Mail, Sparkles, User } from "lucide-react";
// Types pour les CV Templates
export interface CVTemplate {
    id: string;
    description: string;
    icon?: React.ReactNode;
    color?: string;
    gradient?: string;
    fields: CVField[];
    preview: string;
    name: string,
    designation?: string,
    src: string,
    category?: string,
    rating?: number,
    users?: number,
    badge?: string,
    badgeColor?: string,
    premium?: boolean,
}

export interface CVField {
    id: string;
    label: string;
    type: "text" | "textarea" | "email";
    placeholder: string;
    required: boolean;
    icon?: React.ReactNode;
}

export const cvTemplates: CVTemplate[] = [
    {
        id: "professional_blue",
        name: "ProfessionalBlue",
        description: "CV professionnel avec sidebar bleue et design épuré",
        icon: <Briefcase className="w-6 h-6" />,
        color: "sky",
        category: "moderne",
        rating: 5,
        users: 1234,
        badge: "Populaire",
        badgeColor: "orange",
        premium: false,
        gradient: "from-sky-400 to-sky-600",
        preview: "Design moderne en 2 colonnes avec sidebar bleue pour les informations personnelles et compétences",
        designation: "CV Professionnel Bleu",
        src: "/Images/cv-1-blue.png",
        fields: [
            {
                id: "nom",
                label: "Nom",
                type: "text",
                placeholder: "Votre nom",
                required: true,
                icon: <User className="w-4 h-4" />
            },
            {
                id: "prenom",
                label: "Prénom",
                type: "text",
                placeholder: "Votre prénom",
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
                id: "description",
                label: "Description",
                type: "textarea",
                placeholder: "Décrivez votre profil professionnel...",
                required: true
            },
            {
                id: "skills",
                label: "Compétences",
                type: "textarea",
                placeholder: "Listez vos compétences",
                required: true
            },
            {
                id: "langues",
                label: "Langues",
                type: "textarea",
                placeholder: "Langues parlées et niveau",
                required: true
            },
            {
                id: "etude",
                label: "Diplômes",
                type: "textarea",
                placeholder: "Vos diplômes et formations",
                required: true,
                icon: <GraduationCap className="w-4 h-4" />
            },
            {
                id: "experience",
                label: "Expérience",
                type: "textarea",
                placeholder: "Votre expérience professionnelle",
                required: true,
                icon: <Building2 className="w-4 h-4" />
            },
            {
                id: "centres_interet",
                label: "Centres d'intérêt",
                type: "textarea",
                placeholder: "Vos centres d'intérêt",
                required: false
            }
        ]
    },
    {
        id: "modern_dark",
        name: "ModernDark",
        description: "CV moderne avec sidebar sombre et accent orange",
        icon: <Sparkles className="w-6 h-6" />,
        color: "orange",
        gradient: "from-gray-900 to-orange-600",
        preview: "Design élégant avec sidebar sombre, parfait pour se démarquer avec un style moderne et professionnel",
        designation: "CV Moderne Sombre",
        src: "/Images/cv-2-dark.png",
        category: "moderne",
        rating: 5,
        users: 1234,
        badge: "Populaire",
        badgeColor: "orange",
        premium: false,
        fields: [
            {
                id: "nom",
                label: "Nom",
                type: "text",
                placeholder: "Votre nom",
                required: true,
                icon: <User className="w-4 h-4" />
            },
            {
                id: "prenom",
                label: "Prénom",
                type: "text",
                placeholder: "Votre prénom",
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
                id: "nationalite",
                label: "Nationalité",
                type: "text",
                placeholder: "Votre nationalité",
                required: false
            },
            {
                id: "description",
                label: "Profil",
                type: "textarea",
                placeholder: "Décrivez votre profil professionnel...",
                required: true
            },
            {
                id: "skills",
                label: "Compétences",
                type: "textarea",
                placeholder: "Listez vos compétences techniques",
                required: true
            },
            {
                id: "langues",
                label: "Langues",
                type: "textarea",
                placeholder: "Langues parlées avec niveau",
                required: true
            },
            {
                id: "etude",
                label: "Diplômes",
                type: "textarea",
                placeholder: "Vos diplômes et formations",
                required: true,
                icon: <GraduationCap className="w-4 h-4" />
            },
            {
                id: "experience",
                label: "Expérience Professionnelle",
                type: "textarea",
                placeholder: "Votre parcours professionnel",
                required: true,
                icon: <Building2 className="w-4 h-4" />
            }
        ]
    },
    {
        id: "interactive_complete",
        name: "InteractiveComplete",
        description: "CV complet avec toutes les sections (expérience, formation, projets, compétences)",
        icon: <FileText className="w-6 h-6" />,
        color: "indigo",
        gradient: "from-blue-500 to-purple-600",
        preview: "Template complet avec hero section, timeline d'expérience, projets et barres de progression pour les compétences",
        designation: "CV Complet Interactif",
        src: "/Images/cv-interactive.png",
        category: "moderne",
        rating: 5,
        users: 1234,
        badge: "Populaire",
        badgeColor: "orange",
        premium: false,
        fields: [
            {
                id: "nom",
                label: "Nom",
                type: "text",
                placeholder: "Votre nom",
                required: true,
                icon: <User className="w-4 h-4" />
            },
            {
                id: "prenom",
                label: "Prénom",
                type: "text",
                placeholder: "Votre prénom",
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
                id: "description",
                label: "Description",
                type: "textarea",
                placeholder: "Décrivez votre profil professionnel...",
                required: true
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
                id: "skills",
                label: "Compétences",
                type: "textarea",
                placeholder: "Listez vos compétences",
                required: true
            },
            {
                id: "langues",
                label: "Langues",
                type: "textarea",
                placeholder: "Langues parlées et niveau",
                required: true
            },
            {
                id: "experience",
                label: "Expérience",
                type: "textarea",
                placeholder: "Votre expérience professionnelle",
                required: true,
                icon: <Building2 className="w-4 h-4" />
            },
            {
                id: "etude",
                label: "Formation",
                type: "textarea",
                placeholder: "Vos diplômes et formations",
                required: true,
                icon: <GraduationCap className="w-4 h-4" />
            },
            {
                id: "projets",
                label: "Projets",
                type: "textarea",
                placeholder: "Vos projets réalisés",
                required: false
            },
            {
                id: "centres_interet",
                label: "Centres d'intérêt",
                type: "textarea",
                placeholder: "Vos centres d'intérêt",
                required: false
            }
        ]
    },
    {
        id: "terminal_dev",
        name: "TerminalDev",
        description: "CV thème terminal/hacker pour développeurs avec style Matrix",
        icon: <Sparkles className="w-6 h-6" />,
        color: "green",
        gradient: "from-green-500 to-emerald-600",
        preview: "Design unique avec thème terminal, couleurs vertes Matrix, et sections style code pour un CV de développeur qui se démarque",
        designation: "CV Terminal Développeur",
        src: "/Images/cv-terminal.png",
        fields: [
            {
                id: "nom",
                label: "Nom",
                type: "text",
                placeholder: "Votre nom",
                required: true,
                icon: <User className="w-4 h-4" />
            },
            {
                id: "prenom",
                label: "Prénom",
                type: "text",
                placeholder: "Votre prénom",
                required: true,
                icon: <User className="w-4 h-4" />
            },
            {
                id: "profession",
                label: "Profession",
                type: "text",
                placeholder: "Ex: Full Stack Developer",
                required: true,
                icon: <Briefcase className="w-4 h-4" />
            },
            {
                id: "description",
                label: "À propos (README)",
                type: "textarea",
                placeholder: "Décrivez votre profil de développeur...",
                required: true
            },
            {
                id: "email",
                label: "Email",
                type: "email",
                placeholder: "dev@exemple.com",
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
                label: "Localisation",
                type: "text",
                placeholder: "Ville, Pays",
                required: true
            },
            {
                id: "age",
                label: "Âge",
                type: "text",
                placeholder: "Votre âge",
                required: false
            },
            {
                id: "skills",
                label: "Tech Stack",
                type: "textarea",
                placeholder: "Technologies maîtrisées",
                required: true
            },
            {
                id: "langues",
                label: "Langues",
                type: "textarea",
                placeholder: "Langues parlées",
                required: true
            },
            {
                id: "experience",
                label: "Experience Log",
                type: "textarea",
                placeholder: "Votre parcours professionnel",
                required: true,
                icon: <Building2 className="w-4 h-4" />
            },
            {
                id: "etude",
                label: "Education Database",
                type: "textarea",
                placeholder: "Vos formations",
                required: true,
                icon: <GraduationCap className="w-4 h-4" />
            },
            {
                id: "projets",
                label: "Projects.json",
                type: "textarea",
                placeholder: "Vos projets de développement",
                required: false
            },
            {
                id: "centres_interet",
                label: "Interests",
                type: "textarea",
                placeholder: "Vos centres d'intérêt",
                required: false
            }
        ]
    },
    {
        id: "tech-professional",
        name: "CV Tech Professionnel",
        description: "Idéal pour les développeurs et professionnels IT",
        icon: <Briefcase className="w-6 h-6" />,
        color: "blue",
        gradient: "from-blue-500 to-cyan-500",
        preview: "Template moderne avec focus sur les compétences techniques",
        designation: "Satisfied Customer",
        src: "https://images.unsplash.com/photo-1524267213992-b76e8577d046?q=80&w=1368&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fA%3D%3D",
        category: "moderne",
        rating: 5,
        users: 1234,
        badge: "Populaire",
        badgeColor: "orange",
        premium: false,
        fields: [
            {
                id: "company",
                label: "Nom de l'entreprise visée",
                type: "text",
                placeholder: "Ex: Google, Microsoft...",
                required: true,
                icon: <Building2 className="w-4 h-4" />,
            },
            {
                id: "position",
                label: "Poste visé",
                type: "text",
                placeholder: "Ex: Développeur Full Stack Senior",
                required: true,
                icon: <Briefcase className="w-4 h-4" />,
            },
            {
                id: "skills",
                label: "Compétences spécifiques à mettre en avant",
                type: "textarea",
                placeholder: "Ex: React, Node.js, TypeScript, AWS...",
                required: true,
            },
            {
                id: "motivation",
                label: "Motivation principale",
                type: "textarea",
                placeholder: "Pourquoi ce poste vous intéresse...",
                required: false,
            },
        ],
    },
    {
        id: "creative-designer",
        name: "CV Créatif Designer",
        description: "Pour les designers et créatifs",
        icon: <Sparkles className="w-6 h-6" />,
        color: "purple",
        gradient: "from-purple-500 to-pink-500",
        preview: "Design moderne et créatif avec portfolio intégré",
        designation: "Satisfied Customer",
        src: "https://images.unsplash.com/photo-1524267213992-b76e8577d046?q=80&w=1368&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fA%3D%3D",
        category: "creatif",
        rating: 5,
        users: 1234,
        badge: "Populaire",
        badgeColor: "orange",
        premium: false,
        fields: [
            {
                id: "company",
                label: "Studio/Agence visé(e)",
                type: "text",
                placeholder: "Ex: Agence créative, Studio design...",
                required: true,
                icon: <Building2 className="w-4 h-4" />,
            },
            {
                id: "position",
                label: "Rôle créatif",
                type: "text",
                placeholder: "Ex: UI/UX Designer, Directeur Artistique",
                required: true,
                icon: <User className="w-4 h-4" />,
            },
            {
                id: "portfolio",
                label: "Projets phares à mentionner",
                type: "textarea",
                placeholder: "Décrivez vos meilleurs projets...",
                required: true,
            },
            {
                id: "tools",
                label: "Outils maîtrisés",
                type: "text",
                placeholder: "Ex: Figma, Adobe XD, Photoshop...",
                required: false,
            },
        ],
    },
    {
        id: "business-executive",
        name: "CV Business Executive",
        description: "Pour les postes de management et direction",
        icon: <GraduationCap className="w-6 h-6" />,
        color: "green",
        gradient: "from-green-500 to-emerald-500",
        preview: "Format professionnel avec focus sur le leadership",
        designation: "Satisfied Customer",
        src: "https://images.unsplash.com/photo-1524267213992-b76e8577d046?q=80&w=1368&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fA%3D%3D",
        category: "business",
        rating: 5,
        users: 1234,
        badge: "Populaire",
        badgeColor: "orange",
        premium: false,
        fields: [
            {
                id: "company",
                label: "Organisation cible",
                type: "text",
                placeholder: "Ex: Multinationale, PME...",
                required: true,
                icon: <Building2 className="w-4 h-4" />,
            },
            {
                id: "position",
                label: "Poste de direction",
                type: "text",
                placeholder: "Ex: Directeur Commercial, CEO",
                required: true,
                icon: <Briefcase className="w-4 h-4" />,
            },
            {
                id: "achievements",
                label: "Réalisations clés",
                type: "textarea",
                placeholder: "Vos plus grandes réussites professionnelles...",
                required: true,
            },
            {
                id: "leadership",
                label: "Style de leadership",
                type: "textarea",
                placeholder: "Décrivez votre approche managériale...",
                required: false,
            },
        ],
    },
    {
        id: "fresh-graduate",
        name: "CV Jeune Diplômé",
        description: "Pour les nouveaux diplômés et juniors",
        icon: <FileText className="w-6 h-6" />,
        color: "orange",
        gradient: "from-orange-500 to-amber-500",
        preview: "Template optimisé pour mettre en valeur la formation",
        designation: "Satisfied Customer",
        src: "https://images.unsplash.com/photo-1524267213992-b76e8577d046?q=80&w=1368&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fA%3D%3D",
        category: "fresh",
        rating: 5,
        users: 1234,
        badge: "Populaire",
        badgeColor: "orange",
        premium: false,
        fields: [
            {
                id: "company",
                label: "Entreprise souhaitée",
                type: "text",
                placeholder: "Ex: Startup, Grande entreprise...",
                required: true,
                icon: <Building2 className="w-4 h-4" />,
            },
            {
                id: "position",
                label: "Poste junior visé",
                type: "text",
                placeholder: "Ex: Développeur Junior, Assistant Marketing",
                required: true,
                icon: <User className="w-4 h-4" />,
            },
            {
                id: "education",
                label: "Formation récente",
                type: "text",
                placeholder: "Ex: Master en Informatique, Licence en Marketing",
                required: true,
                icon: <GraduationCap className="w-4 h-4" />,
            },
            {
                id: "projects",
                label: "Projets académiques/personnels",
                type: "textarea",
                placeholder: "Décrivez vos projets marquants...",
                required: false,
            },
        ],
    },
    {
        id: "profile_card",
        name: "ProfileCard",
        description: "CV avec photo de profil, layout 2 colonnes, barres de compétences et projets",
        icon: <User className="w-6 h-6" />,
        color: "blue",
        gradient: "from-blue-500 to-purple-600",
        preview: "Design classique avec photo ronde, sidebar pour contact et compétences, section principale pour expérience et projets",
        designation: "CV Carte Profil",
        src: "/Images/cv-profile-card.png",
        fields: [
            {
                id: "nom",
                label: "Nom",
                type: "text",
                placeholder: "Votre nom",
                required: true,
                icon: <User className="w-4 h-4" />
            },
            {
                id: "prenom",
                label: "Prénom",
                type: "text",
                placeholder: "Votre prénom",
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
                id: "description",
                label: "À propos",
                type: "textarea",
                placeholder: "Décrivez votre profil...",
                required: true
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
                id: "skills",
                label: "Compétences",
                type: "textarea",
                placeholder: "Listez vos compétences",
                required: true
            },
            {
                id: "experience",
                label: "Expérience",
                type: "textarea",
                placeholder: "Votre expérience professionnelle",
                required: true,
                icon: <Building2 className="w-4 h-4" />
            },
            {
                id: "etude",
                label: "Formation",
                type: "textarea",
                placeholder: "Vos diplômes et formations",
                required: true,
                icon: <GraduationCap className="w-4 h-4" />
            },
            {
                id: "projets",
                label: "Projets",
                type: "textarea",
                placeholder: "Vos projets réalisés",
                required: false
            }
        ]
    },
    {
        id: "gradient_pro",
        name: "GradientPro",
        description: "CV moderne avec header gradient animé, timeline d'expérience et certifications",
        icon: <Sparkles className="w-6 h-6" />,
        color: "indigo",
        gradient: "from-blue-600 to-indigo-700",
        preview: "Design professionnel avec header gradient dynamique, photo de profil, timeline pour l'expérience, et sections pour certifications",
        designation: "CV Gradient Professionnel",
        src: "/Images/cv-gradient-pro.png",
        category: "gradient",
        rating: 5,
        users: 1234,
        badge: "Populaire",
        badgeColor: "orange",
        premium: false,
        fields: [
            {
                id: "nom",
                label: "Nom",
                type: "text",
                placeholder: "Votre nom",
                required: true,
                icon: <User className="w-4 h-4" />
            },
            {
                id: "prenom",
                label: "Prénom",
                type: "text",
                placeholder: "Votre prénom",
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
                id: "description",
                label: "À propos",
                type: "textarea",
                placeholder: "Décrivez votre profil professionnel...",
                required: true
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
                id: "skills",
                label: "Compétences",
                type: "textarea",
                placeholder: "Listez vos compétences",
                required: true
            },
            {
                id: "experience",
                label: "Expérience",
                type: "textarea",
                placeholder: "Votre expérience professionnelle",
                required: true,
                icon: <Building2 className="w-4 h-4" />
            },
            {
                id: "etude",
                label: "Formation",
                type: "textarea",
                placeholder: "Vos diplômes et formations",
                required: true,
                icon: <GraduationCap className="w-4 h-4" />
            },
            {
                id: "formation",
                label: "Certifications",
                type: "textarea",
                placeholder: "Vos certifications professionnelles",
                required: false
            },
            {
                id: "projets",
                label: "Projets",
                type: "textarea",
                placeholder: "Vos projets réalisés",
                required: false
            }
        ]
    },
    {
        id: "healthcare_pro",
        name: "HealthcarePro",
        description: "CV spécialisé pour professionnels de santé avec thème teal/cyan",
        icon: <FileText className="w-6 h-6" />,
        color: "teal",
        gradient: "from-teal-700 to-cyan-600",
        preview: "Template médical avec sidebar gradient teal, icônes santé, barres de progression pour compétences, et grille d'expertise",
        designation: "CV Professionnel Santé",
        src: "/Images/cv-healthcare.png",
        category: "healthcare",
        rating: 5,
        users: 1234,
        badge: "Populaire",
        badgeColor: "orange",
        premium: false,
        fields: [
            {
                id: "nom",
                label: "Nom",
                type: "text",
                placeholder: "Votre nom",
                required: true,
                icon: <User className="w-4 h-4" />
            },
            {
                id: "prenom",
                label: "Prénom",
                type: "text",
                placeholder: "Votre prénom",
                required: true,
                icon: <User className="w-4 h-4" />
            },
            {
                id: "profession",
                label: "Profession",
                type: "text",
                placeholder: "Ex: Infirmier(ère), Médecin...",
                required: true,
                icon: <Briefcase className="w-4 h-4" />
            },
            {
                id: "description",
                label: "Profil Professionnel",
                type: "textarea",
                placeholder: "Décrivez votre profil médical...",
                required: true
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
                id: "skills",
                label: "Compétences Médicales",
                type: "textarea",
                placeholder: "Compétences techniques et cliniques",
                required: true
            },
            {
                id: "experience",
                label: "Expérience Professionnelle",
                type: "textarea",
                placeholder: "Votre parcours médical",
                required: true,
                icon: <Building2 className="w-4 h-4" />
            },
            {
                id: "etude",
                label: "Formation Académique",
                type: "textarea",
                placeholder: "Vos diplômes médicaux",
                required: true,
                icon: <GraduationCap className="w-4 h-4" />
            },
            {
                id: "formation",
                label: "Certifications",
                type: "textarea",
                placeholder: "Certifications médicales",
                required: false
            },
            {
                id: "centres_interet",
                label: "Langues",
                type: "textarea",
                placeholder: "Langues parlées",
                required: false
            }
        ]
    },
    {
        id: "simple_classic",
        name: "SimpleClassic",
        description: "CV simple et classique avec design minimaliste et professionnel",
        icon: <FileText className="w-6 h-6" />,
        color: "gray",
        gradient: "from-gray-600 to-gray-800",
        preview: "Design épuré et classique avec photo, sections bien définies, barres de progression pour compétences, idéal pour tous secteurs",
        designation: "CV Simple Classique",
        src: "/Images/cv-simple-classic.png",
        category: "simple",
        rating: 5,
        users: 1234,
        badge: "Populaire",
        badgeColor: "orange",
        premium: false,
        fields: [
            {
                id: "nom",
                label: "Nom",
                type: "text",
                placeholder: "Votre nom",
                required: true,
                icon: <User className="w-4 h-4" />
            },
            {
                id: "prenom",
                label: "Prénom",
                type: "text",
                placeholder: "Votre prénom",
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
                id: "description",
                label: "À propos",
                type: "textarea",
                placeholder: "Décrivez votre profil...",
                required: true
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
                required: false
            },
            {
                id: "linkedin",
                label: "LinkedIn",
                type: "text",
                placeholder: "Votre profil LinkedIn",
                required: false
            },
            {
                id: "skills",
                label: "Compétences",
                type: "textarea",
                placeholder: "Listez vos compétences",
                required: true
            },
            {
                id: "experience",
                label: "Expérience",
                type: "textarea",
                placeholder: "Votre expérience professionnelle",
                required: true,
                icon: <Building2 className="w-4 h-4" />
            },
            {
                id: "etude",
                label: "Formation",
                type: "textarea",
                placeholder: "Vos diplômes et formations",
                required: true,
                icon: <GraduationCap className="w-4 h-4" />
            }
        ]
    },
    {
        id: "modern_red",
        name: "ModernRed",
        description: "CV moderne avec forme décorative rouge et layout asymétrique",
        icon: <FileText className="w-6 h-6" />,
        color: "red",
        gradient: "from-red-600 to-rose-600",
        preview: "Design moderne avec forme rouge décorative, layout 5/12-7/12, photo de profil circulaire, sections pour expérience, compétences et intérêts",
        designation: "CV Moderne Rouge",
        src: "/Images/cv-modern-red.png",
        category: "modern",
        rating: 5,
        users: 1234,
        badge: "Populaire",
        badgeColor: "orange",
        premium: false,
        fields: [
            {
                id: "nom",
                label: "Nom",
                type: "text",
                placeholder: "Votre nom",
                required: true,
                icon: <User className="w-4 h-4" />
            },
            {
                id: "prenom",
                label: "Prénom",
                type: "text",
                placeholder: "Votre prénom",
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
                id: "skills",
                label: "Compétences",
                type: "textarea",
                placeholder: "Listez vos compétences",
                required: true
            },
            {
                id: "experience",
                label: "Expérience",
                type: "textarea",
                placeholder: "Votre expérience professionnelle",
                required: true,
                icon: <Building2 className="w-4 h-4" />
            },
            {
                id: "etude",
                label: "Formation",
                type: "textarea",
                placeholder: "Vos diplômes et formations",
                required: true,
                icon: <GraduationCap className="w-4 h-4" />
            },
            {
                id: "centres_interet",
                label: "Centres d'Intérêt",
                type: "textarea",
                placeholder: "Vos centres d'intérêt",
                required: false
            }
        ]
    },
    {
        id: "modern_purple",
        name: "ModernPurple",
        description: "CV moderne avec header gradient bleu-violet et tags de compétences",
        icon: <Sparkles className="w-6 h-6" />,
        color: "purple",
        gradient: "from-blue-600 to-purple-600",
        preview: "Design élégant avec header gradient, photo de profil, contact dans header, bordures colorées pour sections, tags de compétences, et certifications",
        designation: "CV Moderne Violet",
        src: "/Images/cv-modern-purple.png",
        category: "modern",
        rating: 5,
        users: 1234,
        badge: "Populaire",
        badgeColor: "orange",
        premium: false,
        fields: [
            {
                id: "nom",
                label: "Nom",
                type: "text",
                placeholder: "Votre nom",
                required: true,
                icon: <User className="w-4 h-4" />
            },
            {
                id: "prenom",
                label: "Prénom",
                type: "text",
                placeholder: "Votre prénom",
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
                id: "description",
                label: "À propos",
                type: "textarea",
                placeholder: "Décrivez votre profil...",
                required: true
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
                id: "skills",
                label: "Compétences",
                type: "textarea",
                placeholder: "Listez vos compétences",
                required: true
            },
            {
                id: "experience",
                label: "Expérience",
                type: "textarea",
                placeholder: "Votre expérience professionnelle",
                required: true,
                icon: <Building2 className="w-4 h-4" />
            },
            {
                id: "etude",
                label: "Formation",
                type: "textarea",
                placeholder: "Vos diplômes et formations",
                required: true,
                icon: <GraduationCap className="w-4 h-4" />
            },
            {
                id: "formation",
                label: "Certifications",
                type: "textarea",
                placeholder: "Vos certifications professionnelles",
                required: false
            }
        ]
    },
    {
        id: "premium_dark",
        name: "PremiumDark",
        description: "CV premium avec fond sombre, effets de gradient et design moderne",
        icon: <Sparkles className="w-6 h-6" />,
        color: "slate",
        gradient: "from-slate-900 via-purple-900 to-slate-900",
        preview: "Design premium avec fond sombre gradient, avatar avec glow effect, texte gradient coloré, projets en grille, timeline d'expérience, et certifications",
        designation: "CV Premium Sombre",
        src: "/Images/cv-premium-dark.png",
        category: "premium",
        rating: 5,
        users: 1234,
        badge: "Populaire",
        badgeColor: "orange",
        premium: false,
        fields: [
            {
                id: "nom",
                label: "Nom",
                type: "text",
                placeholder: "Votre nom",
                required: true,
                icon: <User className="w-4 h-4" />
            },
            {
                id: "prenom",
                label: "Prénom",
                type: "text",
                placeholder: "Votre prénom",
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
                id: "description",
                label: "À propos",
                type: "textarea",
                placeholder: "Décrivez votre profil...",
                required: true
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
                id: "skills",
                label: "Compétences",
                type: "textarea",
                placeholder: "Listez vos compétences",
                required: true
            },
            {
                id: "experience",
                label: "Expérience",
                type: "textarea",
                placeholder: "Votre expérience professionnelle",
                required: true,
                icon: <Building2 className="w-4 h-4" />
            },
            {
                id: "etude",
                label: "Formation",
                type: "textarea",
                placeholder: "Vos diplômes et formations",
                required: true,
                icon: <GraduationCap className="w-4 h-4" />
            },
            {
                id: "formation",
                label: "Certifications",
                type: "textarea",
                placeholder: "Vos certifications professionnelles",
                required: false
            },
            {
                id: "projets",
                label: "Projets",
                type: "textarea",
                placeholder: "Vos projets réalisés",
                required: false
            }
        ]
    },
];


// export const DefaultValue = {
//     UserPersonal_Info: {
//         prenom: "Prenom",
//         nom: "Nom",
//         age: "Age",
//         nationalité: "Nationalité",
//         email: "Email",
//         telephone: "Telephone",
//         adresse: "Adresse"
//     },
//     UserEtude: [{

//         id: "Id_1",
//         diplome: 'Diplome 1',
//         ecole: "Ecole 1",
//         dateDebut: "Date debut",
//         dateFin: "Date fin",
//         description: "Description de l'etude"
//     }
//         ,
//     {
//         id: "Id_2",
//         diplome: 'Diplome 2',
//         ecole: "Ecole 2",
//         dateDebut: "Date debut",
//         dateFin: "Date fin",
//         description: "Description de l'etude"
//     }
//         ,
//     {
//         id: "Id_3",
//         diplome: 'Diplome 3',
//         ecole: "Ecole 3",
//         dateDebut: "Date debut",
//         dateFin: "Date fin",
//         description: "Description de l'etude"
//     }],
//     UserExperience: [{

//         id: "Id_1",
//         poste: "Poste 1",
//         entreprise: "Entreprise 1",
//         dateDebut: "2000",
//         dateFin: "2005",
//         description: "Description de l'experience 1",
//     }, {
//         id: "Id_2",
//         poste: "Poste 2",
//         entreprise: "Entreprise",
//         dateDebut: "2000",
//         dateFin: "2005",
//         description: "Description de l'experience 2",
//     }
//         , {

//         id: "Id_2",
//         poste: "Poste 2",
//         entreprise: "Entreprise 2",
//         dateDebut: "2000",
//         dateFin: "2005",
//         description: "Description de l'experience 3",
//     }
//         , {
//         id: "Id_4",
//         poste: "Poste 4",
//         entreprise: "Entreprise 4",
//         dateDebut: "2000",
//         dateFin: "2005",
//         description: "Description de l'experience 4",
//     }
//         , {

//         id: "Id_5",
//         poste: "Poste 5",
//         entreprise: "Entreprise 5",
//         dateDebut: "2000",
//         dateFin: "2005",
//         description: "Description de l'experience 5",
//     }
//     ],
//     UserFormation: [{

//         id: "Id_1",
//         nom: "Nom de formation 1",
//         structure: "Structure 1",
//         dateDebut: "2000",
//         dateFin: "2005",
//         description: "Décrivez votre formation ici ..."
//     },
//     {
//         id: "Id_2",
//         nom: "Nom de formation 2",
//         structure: "Structure 2",
//         dateDebut: "2000",
//         dateFin: "2005",
//         description: "Décrivez votre formation ici ..."
//     },
//     {
//         id: "Id_3",
//         nom: "Nom de formation 3",
//         structure: "Structure 3 ",
//         dateDebut: "2000",
//         dateFin: "2005",
//         description: "Décrivez votre formation ici ..."
//     },
//     ],
//     UserProjets: [{
//         id: "Id",
//         titre: "Projet 1",
//         description: "Décrivez votre projet ici ...",
//         lien: "",
//     },
//     {
//         id: "Id",
//         titre: "Projet 2",
//         description: "Décrivez votre projet ici ...",
//         lien: "",
//     },
//     {
//         id: "Id",
//         titre: "Titre",
//         description: "Décrivez votre projet ici ...",
//         lien: "",
//     }],
//     UserSkills: [
//         {
//             id: "Id5644",
//             text: "Competence 1",
//             rate: 4
//         },
//         {
//             id: "Id4654",
//             text: "Competence 2",
//             rate: 4
//         },
//         {
//             id: "Id4654565",
//             text: "Competence 3",
//             rate: 4
//         },
//         {
//             id: "Id4654565",
//             text: "Competence 4",
//             rate: 4
//         },
//     ],
//     UserLangues: [
//         {
//             id: "Id5644",
//             text: "Francais",
//             rate: 5
//         },
//         {
//             id: "Id4654",
//             text: "Anglais",
//             rate: 3
//         },
//         {
//             id: "Id4654565",
//             text: "Mooré",
//             rate: 5
//         },
//     ],
//     UserCentresInteret: [
//         {
//             id: "Id5644",
//             text: "Centre d'interet 1",
//             rate: 4
//         },
//         {
//             id: "Id4654",
//             text: "Centre d'interet 2",
//             rate: 4
//         },
//         {
//             id: "Id4654565",
//             text: "Centre d'interet 3",
//             rate: 4
//         },
//         {
//             id: "Id4654565",
//             text: "Centre d'interet 4",
//             rate: 4
//         },
//     ],
//     UserSkillsTech: [
//         {
//             id: "Id5644",
//             text: "Competence Tech 1",
//             rate: 4
//         },
//         {
//             id: "Id4654",
//             text: "Competence Tech 2",
//             rate: 4
//         },
//         {
//             id: "Id4654565",
//             text: "Competence Tech 3",
//             rate: 4
//         },
//         {
//             id: "Id4654565",
//             text: "Competence Tech 4",
//             rate: 4
//         },
//     ],
// }

////////////////////////////////////////////////Letter Templates Section//////////////////////////////////////////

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

////////////////////////////////////////////////Email Templates Section//////////////////////////////////////////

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
