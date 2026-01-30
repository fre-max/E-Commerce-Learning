import {
    Clock,
    Code,
    FileText,
    Mail,
    MessageSquare,
    RefreshCw,
    Rocket,
    Sparkles,
    Zap
} from "lucide-react";

/**
 * Données des lettres existantes de l'utilisateur
 */
export const userLetters = [
    {
        id: 1,
        name: "Lettre Dev Full Stack",
        template: "Formel Pro",
        lastUpdate: "12/10/2024",
        variables: 8,
        timesUsed: 8,
        thumbnail: "📄",
        isFavorite: true,
    },
    {
        id: 2,
        name: "Lettre Startup Dynamique",
        template: "Startup Moderne",
        lastUpdate: "08/10/2024",
        variables: 7,
        timesUsed: 5,
        thumbnail: "🚀",
        isFavorite: false,
    },
    {
        id: 3,
        name: "Lettre Générale Tech",
        template: "Cordial Pro",
        lastUpdate: "01/09/2024",
        variables: 5,
        timesUsed: 12,
        thumbnail: "💼",
        isFavorite: false,
    },
];

/**
 * Templates disponibles pour l'affichage UI
 */
export const templates = [
    {
        id: 1,
        name: "Lettre Formelle Pro",
        category: "formel",
        rating: 5,
        users: 2456,
        variables: 8,
        icon: "👔",
        badge: "Populaire",
        badgeColor: "orange",
        premium: false,
        tone: "Professionnel",
    },
    {
        id: 2,
        name: "Lettre Cordiale",
        category: "cordial",
        rating: 5,
        users: 1789,
        variables: 6,
        icon: "😊",
        badge: null,
        premium: false,
        tone: "Chaleureux",
    },
    {
        id: 3,
        name: "Lettre Startup",
        category: "startup",
        rating: 4,
        users: 987,
        variables: 5,
        icon: "🚀",
        badge: "Nouveau",
        badgeColor: "green",
        premium: false,
        tone: "Moderne",
    },
    {
        id: 4,
        name: "Lettre Créative",
        category: "creatif",
        rating: 5,
        users: 654,
        variables: 7,
        icon: "🎨",
        badge: "Premium",
        badgeColor: "purple",
        premium: true,
        tone: "Original",
    },
    {
        id: 5,
        name: "Lettre Courte",
        category: "court",
        rating: 4,
        users: 1234,
        variables: 4,
        icon: "⚡",
        badge: "Recommandé",
        badgeColor: "blue",
        premium: false,
        tone: "Direct",
    },
    {
        id: 6,
        name: "Lettre Executive",
        category: "formel",
        rating: 5,
        users: 543,
        variables: 9,
        icon: "💎",
        badge: "Premium",
        badgeColor: "purple",
        premium: true,
        tone: "Haut niveau",
    },
];

/**
 * Catégories de lettres
 */
export const categories = [
    { id: "tous", label: "Tous", icon: Mail },
    { id: "formel", label: "Formel", icon: FileText },
    { id: "cordial", label: "Cordial", icon: MessageSquare },
    { id: "startup", label: "Startup", icon: Rocket },
    { id: "creatif", label: "Créatif", icon: Sparkles },
    { id: "court", label: "Court", icon: Zap },
];

/**
 * Statistiques globales
 */
export const statsData = [
    {
        label: "Mes Lettres",
        value: 3,
        icon: Mail,
        color: "green",
    },
    {
        label: "Réutilisations",
        value: 25,
        icon: RefreshCw,
        color: "blue",
    },
    {
        label: "Temps économisé",
        value: "2h 30m",
        icon: Clock,
        color: "orange",
    },
    {
        label: "Variables moy.",
        value: 7,
        icon: Code,
        color: "purple",
    },
];

/**
 * Contenu de démo pour la modale interactive
 */
export const letterContentDemo = `Bonjour {{destinataire}},

Je me permets de vous adresser ma candidature pour le poste de {{poste}} au sein de {{entreprise}}.

Fort de {{experience}} années d'expérience dans le domaine de {{secteur}}, je suis convaincu que mes compétences en {{competences}} correspondent parfaitement aux attentes de votre entreprise.

Disponible à partir du {{date_disponibilite}}, je serais ravi d'échanger avec vous pour discuter plus en détail de cette opportunité.

Dans l'attente de votre retour, je vous prie d'agréer, {{civilite}} {{destinataire}}, l'expression de mes salutations distinguées.

{{signature}}`;
