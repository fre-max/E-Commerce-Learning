export const DefaultValue = {
    UserPersonal_Info: {
        prenom: "Abdoulaye",
        nom: "Kaboré",
        age: "27 ans",
        nationalité: "Burkinabè",
        email: "abdoulaye.kabore@example.com",
        telephone: "+226 00 00 00 00",
        adresse: "Ouagadougou, Burkina Faso"
    },

    UserEtude: [
        {
            id: "etude_1",
            diplome: "Licence en Informatique",
            ecole: "Université Joseph Ki-Zerbo",
            dateDebut: "2018",
            dateFin: "2021",
            description:
                "Formation en informatique générale : développement web, base de données, réseaux et algorithmique."
        },
        {
            id: "etude_2",
            diplome: "Baccalauréat Série D",
            ecole: "Lycée Philippe Zinda Kabore",
            dateDebut: "2015",
            dateFin: "2018",
            description:
                "Enseignement secondaire scientifique axé sur les mathématiques et les sciences naturelles."
        }
    ],

    UserExperience: [
        {
            id: "exp_1",
            poste: "Assistant Informatique",
            entreprise: "Société Burkinabè des Télécommunications",
            dateDebut: "2022",
            dateFin: "2024",
            description:
                "Support technique, maintenance des équipements, gestion du parc informatique, installation de logiciels."
        },
        {
            id: "exp_2",
            poste: "Stagiaire Développeur Web",
            entreprise: "Agence Digitale FasoTech",
            dateDebut: "2021",
            dateFin: "2022",
            description:
                "Développement de sites web sous React & Laravel, optimisation SEO, intégration UI."
        }
    ],

    UserFormation: [
        {
            id: "form_1",
            nom: "Formation Développement Web",
            structure: "Simplon Burkina Faso",
            dateDebut: "2023",
            dateFin: "2023",
            description:
                "Développement d’applications modernes avec JavaScript, React et Node.js."
        },
        {
            id: "form_2",
            nom: "Certification Réseau Informatique",
            structure: "Centre National de l’Informatique (CNI)",
            dateDebut: "2022",
            dateFin: "2022",
            description:
                "Base des réseaux, configuration des routeurs, sécurité réseau."
        }
    ],

    UserProjets: [
        {
            id: "proj_1",
            titre: "Plateforme de gestion scolaire",
            description:
                "Développement d’une application permettant aux écoles de gérer les élèves, notes et emplois du temps.",
            lien: ""
        },
        {
            id: "proj_2",
            titre: "Site vitrine pour une PME locale",
            description:
                "Création d’un site professionnel responsive pour une entreprise burkinabè de prestation de services.",
            lien: ""
        }
    ],

    UserSkills: [
        { id: "sk1", text: "Travail en équipe", rate: 5 },
        { id: "sk2", text: "Gestion du temps", rate: 4 },
        { id: "sk3", text: "Adaptabilité", rate: 4 },
        { id: "sk4", text: "Esprit d’initiative", rate: 5 }
    ],

    UserLangues: [
        { id: "lg1", text: "Français", rate: 5 },
        { id: "lg2", text: "Anglais", rate: 3 },
        { id: "lg3", text: "Mooré", rate: 5 }
    ],

    UserCentresInteret: [
        { id: "ci1", text: "Sport (football)", rate: 4 },
        { id: "ci2", text: "Lecture", rate: 4 },
        { id: "ci3", text: "Technologies numériques", rate: 5 },
        { id: "ci4", text: "Musique", rate: 4 }
    ],

    UserSkillsTech: [
        { id: "tech1", text: "React.js", rate: 4 },
        { id: "tech2", text: "JavaScript", rate: 4 },
        { id: "tech3", text: "HTML / CSS", rate: 5 },
        { id: "tech4", text: "Git & GitHub", rate: 4 }
    ]
};

////////////////////////////////////////////////CV Templates Section//////////////////////////////////////////
import { BookOpen, Briefcase, Building2, CheckCircle, FileText, GraduationCap, Sparkles, Target, User, Zap } from "lucide-react";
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
        src: "/Images/cv-premium-dark.png",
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

export const categories = [
    { id: "tous", label: "Tous", icon: FileText },
    { id: "moderne", label: "Moderne", icon: Sparkles },
    { id: "classique", label: "Classique", icon: BookOpen },
    { id: "creatif", label: "Créatif", icon: Target },
    { id: "minimaliste", label: "Minimaliste", icon: Zap },
    { id: "ats", label: "ATS-Friendly", icon: CheckCircle },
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
