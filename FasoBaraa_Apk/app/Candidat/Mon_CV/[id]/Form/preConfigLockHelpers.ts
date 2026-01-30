/**
 * Helpers pour le système de verrouillage des champs pré-configurés
 * Adapté à la nouvelle structure des stores CVPréConfigStore
 */


/**
 * Retourne la classe CSS pour la bordure en fonction du statut de verrouillage
 * @param isLocked true si le champ est verrouillé
 * @returns La classe CSS
 */
export const getPreConfigFieldBorderClass = (isLocked: boolean): string => {
    return isLocked
        ? "border-amber-500 ring-amber-500 focus:border-amber-500 focus:ring-amber-500"
        : "border-green-500 ring-green-500 focus:border-green-500 focus:ring-green-500";
};


/**
 * Toggle le statut isVariable de toute une section (ex: toutes les études)
 * @param storeData Les données actuelles du store
 * @param updateStore La fonction pour mettre à jour le store
 */
export const togglePreConfigSectionVariable = (
    storeData: any,
    updateStore: (data: any) => void
): void => {
    try {
        const newData = JSON.parse(JSON.stringify(storeData));
        newData.isVariable = !newData.isVariable;
        updateStore(newData);
    } catch (error) {
        console.error('Erreur lors du toggle du statut de verrouillage de la section:', error);
    }
};
