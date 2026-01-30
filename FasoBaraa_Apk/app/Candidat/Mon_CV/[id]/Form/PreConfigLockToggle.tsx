"use client"
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from "@/components/ui/tooltip";
import { Lock, Unlock } from 'lucide-react';
import { useState } from 'react';


interface PreConfigSectionLockToggleButtonProps {
    storeData: any; // Les données du store
    updateStore: (data: any) => void; // Fonction pour mettre à jour le store
}

/**
 * Bouton de verrouillage/déverrouillage pour toute une section
 */
export const PreConfigSectionLockToggleButton = ({
    storeData,
    updateStore
}: PreConfigSectionLockToggleButtonProps) => {
    const [isAnimating, setIsAnimating] = useState(false);
    const isLocked = storeData?.isVariable === false;

    const handleClick = () => {
        if (isAnimating) return;

        // Vérifier que storeData existe avant de le manipuler
        if (!storeData) {
            console.warn('storeData est undefined, impossible de toggle le verrouillage de la section');
            return;
        }

        setIsAnimating(true);

        try {
            const newData = JSON.parse(JSON.stringify(storeData));
            newData.isVariable = !newData.isVariable;
            updateStore(newData);
        } catch (error) {
            console.error('Erreur lors du toggle du statut de verrouillage de la section:', error);
        }

        setTimeout(() => setIsAnimating(false), 600);
    };

    return (
        <TooltipProvider>
            <Tooltip>
                <TooltipTrigger asChild>
                    <button
                        onClick={handleClick}
                        className={`
                            relative w-7 h-7 rounded-lg overflow-hidden
                            transition-all duration-300
                            ${!isLocked ? 'bg-green-100 hover:bg-green-200' : 'bg-amber-100 hover:bg-amber-200'}
                            focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2
                            shadow-sm hover:shadow-md
                        `}
                        aria-label={isLocked ? "Rendre la section variable" : "Verrouiller la section"}
                    >
                        {/* Icône Lock - visible quand verrouillé */}
                        <div
                            className={`
                                absolute inset-0 flex items-center justify-center
                                transition-all duration-300 ease-in-out
                                ${isLocked ? 'translate-y-0 opacity-100' : '-translate-y-12 opacity-0'}
                            `}
                        >
                            <Lock size={14} className="text-amber-600" />
                        </div>

                        {/* Icône Unlock - visible quand déverrouillé */}
                        <div
                            className={`
                                absolute inset-0 flex items-center justify-center
                                transition-all duration-300 ease-in-out
                                ${!isLocked ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}
                            `}
                        >
                            <Unlock size={14} className="text-green-600" />
                        </div>
                    </button>
                </TooltipTrigger>
                <TooltipContent>
                    <p className="text-xs">
                        {isLocked
                            ? "Cliquez pour rendre toute la section variable"
                            : "Cliquez pour verrouiller toute la section"}
                    </p>
                </TooltipContent>
            </Tooltip>
        </TooltipProvider>
    );
};
