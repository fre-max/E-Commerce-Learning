/**
 * Helpers pour le système de verrouillage des champs pré-configurés
 * Adapté à la structure des stores LettrePreConfigStore
 */

/**
 * Récupère le statut de verrouillage d'un champ dans un store pré-configuré
 * @param fieldPath Le chemin du champ (ex: "nom")
 * @param storeData Les données du store (ex: Lettre_Personal_Info)
 * @returns true si le champ est verrouillé (isVariable = false), false sinon
 */
export const getPreConfigFieldLockStatus = (
    fieldPath: string,
    storeData: any
): boolean => {
    try {
        // Si le store entier est verrouillé
        if (storeData?.isVariable === false) {
            return true;
        }

        // Parser le chemin pour accéder au champ spécifique
        const pathParts = fieldPath.split('.');
        let current = storeData?.data || storeData;

        for (const part of pathParts) {
            if (current === undefined || current === null) {
                return false;
            }
            current = current[part];
        }

        // Vérifier si le champ a une propriété isVariable
        if (current && typeof current === 'object' && 'isVariable' in current) {
            return current.isVariable === false;
        }

        return false;
    } catch (error) {
        console.error('Erreur lors de la récupération du statut de verrouillage:', error);
        return false;
    }
};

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
 * Toggle le statut isVariable d'un champ dans un store pré-configuré
 * @param fieldPath Le chemin du champ (ex: "nom")
 * @param storeData Les données actuelles du store
 * @param updateStore La fonction pour mettre à jour le store
 */
export const togglePreConfigFieldVariable = (
    fieldPath: string,
    storeData: any,
    updateStore: (data: any) => void
): void => {
    try {
        // Créer une copie profonde des données
        const newData = JSON.parse(JSON.stringify(storeData));

        // Parser le chemin pour accéder au champ spécifique
        const pathParts = fieldPath.split('.');
        let current = newData.data || newData;

        for (let i = 0; i < pathParts.length; i++) {
            const part = pathParts[i];

            if (i === pathParts.length - 1) {
                // Dernier élément du chemin
                if (current[part] && typeof current[part] === 'object' && 'isVariable' in current[part]) {
                    current[part].isVariable = !current[part].isVariable;
                } else if (current[part] && typeof current[part] === 'object') {
                    // Si le champ n'a pas de propriété isVariable, on l'ajoute
                    current[part].isVariable = false;
                } else if (!current[part]) {
                    // Création si n'existe pas
                    current[part] = { value: '', isVariable: false };
                }
            } else {
                current = current[part];
            }
        }

        // Mettre à jour le store
        updateStore(newData);
    } catch (error) {
        console.error('Erreur lors du toggle du statut de verrouillage:', error);
    }
};

/**
 * Toggle le statut isVariable de toute une section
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
/**
 * Toggle le statut isVariable de TOUS les champs d'une section
 * @param storeData Les données actuelles du store
 * @param lock true pour tout verrouiller, false pour tout déverrouiller
 * @param updateStore La fonction pour mettre à jour le store
 */
export const togglePreConfigSectionAllFields = (
    storeData: any,
    lock: boolean,
    updateStore: (data: any) => void
): void => {
    try {
        const newData = JSON.parse(JSON.stringify(storeData));
        const data = newData.data || newData;

        Object.keys(data).forEach(key => {
            if (data[key] && typeof data[key] === 'object' && 'isVariable' in data[key]) {
                data[key].isVariable = !lock;
            }
        });

        // On peut aussi décider de verrouiller/déverrouiller la section elle-même
        newData.isVariable = !lock;

        updateStore(newData);
    } catch (error) {
        console.error('Erreur lors du toggle global de la section:', error);
    }
};
