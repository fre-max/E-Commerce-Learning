import { UITabConfig } from "./PreConfigTypes";

/**
 * Récupère le statut de verrouillage d'un champ
 * @param fieldId L'ID du champ
 * @param tabs La liste des onglets (tabs) du store
 * @param tabId (Optionnel) L'ID de l'onglet spécifique pour optimiser la recherche
 * @returns true si le champ est verrouillé (isVariable = false), false sinon
 */
export const getFieldLockStatus = (fieldId: string, tabs: UITabConfig[], tabId?: string): boolean => {
    if (tabId) {
        const tab = tabs.find(t => t.id === tabId);
        if (tab) {
            const field = tab.Fields.find(f => f.id === fieldId);
            return field ? !field.isVariable : false;
        }
    } else {
        for (const tab of tabs) {
            const field = tab.Fields.find(f => f.id === fieldId);
            if (field) {
                return !field.isVariable;
            }
        }
    }
    return false;
};

/**
 * Retourne la classe CSS pour la bordure en fonction du statut de verrouillage
 * @param isLocked true si le champ est verrouillé
 * @returns La classe CSS
 */
export const getFieldBorderClass = (isLocked: boolean): string => {
    return isLocked ? "border-amber-500 ring-amber-500" : "border-green-500 ring-green-500";
};
