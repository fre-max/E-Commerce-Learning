"use client"
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from "@/components/ui/tooltip";
import { Lock, Unlock } from 'lucide-react';
import { useState } from 'react';
import { togglePreConfigFieldVariable, togglePreConfigSectionAllFields, togglePreConfigSectionVariable } from "./preConfigLockHelpers";

interface PreConfigLockToggleButtonProps {
    fieldPath: string;
    storeData: any;
    updateStore: (data: any) => void;
    isLocked: boolean;
}

/**
 * Bouton de verrouillage/déverrouillage pour les champs pré-configurés des lettres.
 */
export const PreConfigLockToggleButton = ({
    fieldPath,
    storeData,
    updateStore,
    isLocked
}: PreConfigLockToggleButtonProps) => {
    const [isAnimating, setIsAnimating] = useState(false);

    const handleClick = () => {
        if (isAnimating) return;
        if (!storeData) return;

        setIsAnimating(true);
        togglePreConfigFieldVariable(fieldPath, storeData, updateStore);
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
                        aria-label={isLocked ? "Rendre le champ variable" : "Verrouiller le champ"}
                    >
                        <div className={`absolute inset-0 flex items-center justify-center transition-all duration-300 ease-in-out ${isLocked ? 'translate-y-0 opacity-100' : '-translate-y-12 opacity-0'}`}>
                            <Lock size={14} className="text-amber-600" />
                        </div>
                        <div className={`absolute inset-0 flex items-center justify-center transition-all duration-300 ease-in-out ${!isLocked ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`}>
                            <Unlock size={14} className="text-green-600" />
                        </div>
                    </button>
                </TooltipTrigger>
                <TooltipContent>
                    <p className="text-xs">
                        {isLocked
                            ? "Déverrouillé = Ce champ sera modifiable lors de la postulation"
                            : "Verrouillé = Ce champ sera fixe et non modifiable lors de la postulation"}
                    </p>
                </TooltipContent>
            </Tooltip>
        </TooltipProvider>
    );
};

interface PreConfigSectionLockToggleButtonProps {
    storeData: any;
    updateStore: (data: any) => void;
}

/**
 * Bouton de verrouillage/déverrouillage pour toute une section de la lettre.
 */
export const PreConfigSectionLockToggleButton = ({
    storeData,
    updateStore
}: PreConfigSectionLockToggleButtonProps) => {
    const [isAnimating, setIsAnimating] = useState(false);
    const isLocked = storeData?.isVariable === false;

    const handleClick = () => {
        if (isAnimating) return;
        if (!storeData) return;

        setIsAnimating(true);
        togglePreConfigSectionVariable(storeData, updateStore);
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
                        <div className={`absolute inset-0 flex items-center justify-center transition-all duration-300 ease-in-out ${isLocked ? 'translate-y-0 opacity-100' : '-translate-y-12 opacity-0'}`}>
                            <Lock size={14} className="text-amber-600" />
                        </div>
                        <div className={`absolute inset-0 flex items-center justify-center transition-all duration-300 ease-in-out ${!isLocked ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`}>
                            <Unlock size={14} className="text-green-600" />
                        </div>
                    </button>
                </TooltipTrigger>
                <TooltipContent>
                    <p className="text-xs">
                        {isLocked
                            ? "Déverrouiller la section entière pour la postulation"
                            : "Verrouiller la section entière (elle ne sera pas demandée)"}
                    </p>
                </TooltipContent>
            </Tooltip>
        </TooltipProvider>
    );
};

/**
 * Bouton de verrouillage/déverrouillage MASSIF pour tous les champs d'une section.
 */
export const PreConfigBulkLockToggleButton = ({
    storeData,
    updateStore
}: {
    storeData: any;
    updateStore: (data: any) => void;
}) => {
    const [isAnimating, setIsAnimating] = useState(false);

    const handleLockAll = () => {
        if (isAnimating) return;
        setIsAnimating(true);
        togglePreConfigSectionAllFields(storeData, true, updateStore);
        setTimeout(() => setIsAnimating(false), 600);
    };

    const handleUnlockAll = () => {
        if (isAnimating) return;
        setIsAnimating(true);
        togglePreConfigSectionAllFields(storeData, false, updateStore);
        setTimeout(() => setIsAnimating(false), 600);
    };

    return (
        <TooltipProvider>
            <div className="flex gap-1 bg-gray-50 p-1 rounded-lg border border-gray-100 shadow-inner">
                <Tooltip>
                    <TooltipTrigger asChild>
                        <button
                            onClick={handleLockAll}
                            className="p-1.5 hover:bg-amber-100 rounded-md transition-all text-amber-600 active:scale-90"
                            aria-label="Tout verrouiller"
                        >
                            <Lock size={12} />
                        </button>
                    </TooltipTrigger>
                    <TooltipContent>Tout verrouiller</TooltipContent>
                </Tooltip>

                <Tooltip>
                    <TooltipTrigger asChild>
                        <button
                            onClick={handleUnlockAll}
                            className="p-1.5 hover:bg-green-100 rounded-md transition-all text-green-600 active:scale-90"
                            aria-label="Tout déverrouiller"
                        >
                            <Unlock size={12} />
                        </button>
                    </TooltipTrigger>
                    <TooltipContent>Tout déverrouiller</TooltipContent>
                </Tooltip>
            </div>
        </TooltipProvider>
    );
};
