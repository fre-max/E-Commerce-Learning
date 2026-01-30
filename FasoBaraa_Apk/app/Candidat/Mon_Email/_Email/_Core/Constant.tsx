import {
    FileText,
    Image,
    Link,
    List,
    Mail,
    Minus,
    MousePointer,
    Send,
    Table,
    TrendingUp,
    Type
} from "lucide-react";

/**
 * Statistiques affichées sur le tableau de bord
 */
export const stats = [
    { label: "Emails créés", value: "24", icon: Mail, color: "bg-blue-500" },
    { label: "Emails envoyés", value: "18", icon: Send, color: "bg-green-500" },
    { label: "Brouillons", value: "6", icon: FileText, color: "bg-orange-500" },
    {
        label: "Taux d'ouverture",
        value: "78%",
        icon: TrendingUp,
        color: "bg-purple-500",
    },
];

/**
 * Liste des templates d'emails disponibles
 */
export const templates = [
    {
        id: 1,
        title: "Candidature Spontanée - Formel",
        category: "candidature",
        tone: "Formel",
        sector: "Tous secteurs",
        description: "Email professionnel pour une candidature spontanée",
        uses: 1245,
        rating: 4.8,
        new: false,
        popular: true,
        premium: false,
        thumbnail: "📄",
        preview: `Madame, Monsieur,\n\nJe me permets de vous adresser ma candidature pour un poste au sein de votre entreprise.\n\nDiplômé(e) en [Votre formation], je possède [X années] d'expérience...`,
    },
    {
        id: 2,
        title: "Réponse à Offre d'Emploi - Moderne",
        category: "reponse",
        tone: "Semi-formel",
        sector: "Tech",
        description: "Réponse percutante pour postuler à une offre",
        uses: 2340,
        rating: 4.9,
        new: false,
        popular: true,
        premium: false,
        thumbnail: "💼",
        preview: `Bonjour [Nom du recruteur],\n\nJ'ai découvert avec enthousiasme votre offre pour le poste de [Poste] et je souhaite vous présenter ma candidature...`,
    },
    {
        id: 3,
        title: "Relance Candidature - Courtois",
        category: "relance",
        tone: "Semi-formel",
        sector: "Tous secteurs",
        description: "Relancez poliment votre candidature",
        uses: 876,
        rating: 4.7,
        new: false,
        popular: false,
        premium: false,
        thumbnail: "🔔",
        preview: `Bonjour [Nom du recruteur],\n\nJe me permets de revenir vers vous concernant ma candidature envoyée le [Date]...`,
    },
    {
        id: 4,
        title: "Remerciement Post-Entretien",
        category: "remerciement",
        tone: "Semi-formel",
        sector: "Tous secteurs",
        description: "Remerciez après un entretien d'embauche",
        uses: 1567,
        rating: 4.9,
        new: false,
        popular: true,
        premium: false,
        thumbnail: "🙏",
        preview: `Bonjour [Nom du recruteur],\n\nJe tenais à vous remercier pour l'entretien que nous avons eu le [Date]...`,
    },
    {
        id: 5,
        title: "Demande de Stage - Étudiant",
        category: "stage",
        tone: "Formel",
        sector: "Éducation",
        description: "Demande de stage pour étudiants",
        uses: 3421,
        rating: 4.8,
        new: false,
        popular: true,
        premium: false,
        thumbnail: "🎓",
        preview: `Madame, Monsieur,\n\nActuellement étudiant(e) en [Formation] à [Établissement], je recherche un stage de [Durée]...`,
    },
    {
        id: 6,
        title: "Networking Professionnel - LinkedIn",
        category: "networking",
        tone: "Créatif",
        sector: "Tous secteurs",
        description: "Développez votre réseau professionnel",
        uses: 654,
        rating: 4.6,
        new: true,
        popular: false,
        premium: false,
        thumbnail: "🤝",
        preview: `Bonjour [Prénom],\n\nJ'ai remarqué votre profil sur LinkedIn et j'ai été impressionné(e) par votre parcours...`,
    },
    {
        id: 7,
        title: "Candidature Créative - Startup",
        category: "candidature",
        tone: "Créatif",
        sector: "Tech",
        description: "Email créatif pour startups innovantes",
        uses: 432,
        rating: 4.7,
        new: true,
        popular: false,
        premium: true,
        thumbnail: "🚀",
        preview: `Hey [Prénom] ! 👋\n\nJ'ai découvert [Nom startup] et j'ai eu un coup de cœur instantané...`,
    },
    {
        id: 8,
        title: "Demande d'Information Entreprise",
        category: "information",
        tone: "Formel",
        sector: "Tous secteurs",
        description: "Renseignez-vous sur une entreprise",
        uses: 234,
        rating: 4.5,
        new: false,
        popular: false,
        premium: false,
        thumbnail: "❓",
        preview: `Madame, Monsieur,\n\nJe m'intéresse vivement à votre entreprise et souhaiterais obtenir des informations...`,
    },
];

/**
 * Liste des emails envoyés ou en brouillon de l'utilisateur
 */
export const myEmails = [
    {
        id: 1,
        subject: "Candidature pour Développeur Full Stack - TechBF",
        category: "Candidature",
        recipient: "rh@techbf.com",
        status: "sent",
        created: "15 Oct 2024",
        sent: "15 Oct 2024",
        opened: true,
        openRate: 1,
        clicks: 2,
    },
    {
        id: 2,
        subject: "Relance candidature Chef de Projet - BOA",
        category: "Relance",
        recipient: "recrutement@boa.bf",
        status: "sent",
        created: "12 Oct 2024",
        sent: "13 Oct 2024",
        opened: false,
        openRate: 0,
        clicks: 0,
    },
    {
        id: 3,
        subject: "Demande de stage en développement web",
        category: "Stage",
        recipient: "stages@orange.bf",
        status: "draft",
        created: "10 Oct 2024",
        sent: null,
        completion: 75,
    },
];

/**
 * Catégories de filtres pour les templates
 */
export const categories = [
    { id: "all", name: "Tous les templates", icon: "📧" },
    { id: "candidature", name: "Candidature spontanée", icon: "📄" },
    { id: "reponse", name: "Réponse à offre", icon: "💼" },
    { id: "relance", name: "Relance", icon: "🔔" },
    { id: "remerciement", name: "Remerciement", icon: "🙏" },
    { id: "stage", name: "Demande de stage", icon: "🎓" },
    { id: "networking", name: "Networking", icon: "🤝" },
    { id: "information", name: "Information", icon: "❓" },
];

/**
 * Blocs disponibles dans l'éditeur d'email
 */
export const editorBlocks = [
    { id: "text", name: "Texte", icon: Type },
    { id: "image", name: "Image", icon: Image },
    { id: "button", name: "Bouton", icon: MousePointer },
    { id: "separator", name: "Séparateur", icon: Minus },
    { id: "list", name: "Liste", icon: List },
    { id: "link", name: "Lien", icon: Link },
    { id: "table", name: "Tableau", icon: Table },
];
