"use client"
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from "@/components/ui/tooltip";
import { useEmailLockStore } from '@/lib/zustand/Email/EmailLockStore';
import { Lock, Unlock } from 'lucide-react';
import { useState } from 'react';

interface Lock_UnlockProps {
    field: {
        id: string;
        isVariable: boolean;
    };
    tabId?: string; // Optionnel, par défaut "Personal_Info"
}
// export default function Lock_Unlock({ field }: Lock_UnlockProps) {
//     const [variable, setVariable] = useState(field.isVariable);
//     const { toggleFieldVariable } = UserStore();

//     const toggleVariable = (id: string) => {
//         toggleFieldVariable(field.id, id);
//         setVariable(!variable);
//     };
//     return (
//         <button
//             onClick={() => toggleVariable(field.id)}
//             className="relative group focus:outline-none"
//             aria-label={variable ? "Verrouiller le champ" : "Rendre le champ variable"}
//         >
//             <div className={`
//                         relative w-10 h-6 rounded-full transition-all duration-500 ease-out
//                         ${variable
//                     ? 'bg-blue-400'
//                     : 'bg-purple-600'
//                 }
//                         shadow-lg group-hover:shadow-xl
//                         transform group-hover:scale-105
//                       `}>

//                 {/* Curseur avec effet de bounce */}
//                 <div
//                     className={`
//                             absolute top-1 w-4 h-4 bg-white rounded-full
//                             transition-all duration-500 ease-out
//                             ${variable ? 'top-11' : 'top-1'}
//                             shadow-xl
//                             flex items-center justify-center
//                             transform group-hover:scale-110
//                           `}
//                     style={{
//                         transitionTimingFunction: variable
//                             ? 'cubic-bezier(0.68, -0.55, 0.265, 1.55)'
//                             : 'cubic-bezier(0.68, -0.55, 0.265, 1.55)'
//                     }}
//                 >
//                     {/* Animation de scale et rotation pour l'icône */}
//                     <div className="relative w-5 h-5">
//                         {/* Icône Lock */}
//                         <div className={`
//                               absolute inset-0 flex items-center justify-center
//                               transition-all duration-500
//                               ${!variable
//                                 ? 'opacity-100 scale-100 rotate-0'
//                                 : 'opacity-0 scale-0 rotate-180'
//                             }
//                             `}>
//                             <Lock size={14} className="text-red-600" strokeWidth={2.5} />
//                         </div>

//                         {/* Icône Unlock */}
//                         <div className={`
//                               absolute inset-0 flex items-center justify-center
//                               transition-all duration-500
//                               ${variable
//                                 ? 'opacity-100 scale-100 rotate-0'
//                                 : 'opacity-0 scale-0 -rotate-180'
//                             }
//                             `}>
//                             <Unlock size={14} className="text-gray-500" strokeWidth={2.5} />
//                         </div>
//                     </div>

//                 </div>

//                 {/* Texte intégré dans le switch */}
//                 <div className="absolute inset-0 flex items-center justify-between px-3 pointer-events-none">
//                     <span className={`
//                             text-[10px] font-bold transition-all duration-500
//                             ${!variable ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-2'}
//                           `}>

//                     </span>
//                     <span className={`
//                             text-[10px] font-bold text-white transition-all duration-500
//                             ${variable ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-2'}
//                           `}>
//                         VAR
//                     </span>
//                 </div>
//             </div>
//         </button>)
// }



export const LockToggleButton = ({ field, tabId = "Personal_Info" }: Lock_UnlockProps) => {
    const { toggleFieldVariable, tabs } = useEmailLockStore();

    // Récupérer l'état réel depuis le store
    const tab = tabs.find((t) => t.id === tabId);
    const fieldInStore = tab?.Fields.find((f) => f.id === field.id);
    const isVariable = fieldInStore?.isVariable ?? false;


    console.log(tab);

    const [isAnimating, setIsAnimating] = useState(false);

    const handleClick = () => {
        if (isAnimating) return;
        setIsAnimating(true);
        toggleFieldVariable(tabId, field.id);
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
                            ${isVariable ? 'bg-blue-100 hover:bg-blue-200' : 'bg-orange-100 hover:bg-orange-200'}
                            focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2
                            shadow-sm hover:shadow-md
                        `}
                        aria-label={isVariable ? "Verrouiller le champ" : "Rendre le champ variable"}
                    >
                        {/* Icône Lock - visible quand verrouillé */}
                        <div
                            className={`
                                absolute inset-0 flex items-center justify-center
                                transition-all duration-300 ease-in-out
                                ${!isVariable ? 'translate-y-0 opacity-100' : '-translate-y-12 opacity-0'}
                            `}
                        >
                            <Lock size={14} className="text-orange-600" />
                        </div>

                        {/* Icône Unlock - visible quand déverrouillé */}
                        <div
                            className={`
                                absolute inset-0 flex items-center justify-center
                                transition-all duration-300 ease-in-out
                                ${isVariable ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}
                            `}
                        >
                            <Unlock size={14} className="text-blue-600" />
                        </div>
                    </button>
                </TooltipTrigger>
                <TooltipContent>
                    <p className="text-xs">
                        {isVariable
                            ? "Cliquez pour verrouiller ce champ"
                            : "Cliquez pour rendre ce champ variable"}
                    </p>
                </TooltipContent>
            </Tooltip>
        </TooltipProvider>
    );
};