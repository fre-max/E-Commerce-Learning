import { AlertCircle, Folder, HardDrive, Shield } from "lucide-react";
import { Category } from "./useDocumentStore";

/**
 * Catégories par défaut pour les documents.
 */
export const defaultCategories: Category[] = [
    { id: "identite", name: "Documents d'identité", icon: "📋", count: 0 },
    { id: "academique", name: "Documents académiques", icon: "🎓", count: 0 },
    { id: "professionnel", name: "Documents professionnels", icon: "💼", count: 0 },
    { id: "autres", name: "Autres documents", icon: "📜", count: 0 },
];

/**
 * Données pour les cartes de statistiques (si utilisées).
 */
export const statsData = [
    {
        label: "Total Documents",
        value: "0",
        icon: Folder,
        color: "blue",
    },
    {
        label: "Espace Utilisé",
        value: "0 MB",
        subValue: "sur 10 MB",
        icon: HardDrive,
        color: "green",
    },
    {
        label: "Vérifiés",
        value: "0",
        icon: Shield,
        color: "purple",
    },
    {
        label: "À Expulser",
        value: "0",
        icon: AlertCircle,
        color: "orange",
    },
];
