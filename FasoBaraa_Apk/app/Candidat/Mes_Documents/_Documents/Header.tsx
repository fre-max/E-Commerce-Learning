"use client";

import { FileStack, HardDrive } from "lucide-react";
import { useDocumentStore } from "./_Core/useDocumentStore";

/**
 * En-tête de la page Mes Documents avec indicateur de stockage.
 */
export const Header = () => {
    const { getTotalStorageUsed, storageLimit } = useDocumentStore();
    const usedStorage = getTotalStorageUsed();
    const percentage = (usedStorage / storageLimit) * 100;

    return (
        <div className="bg-white border-b border-slate-200 sticky top-0 z-30 shadow-sm w-full">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 sm:gap-6">
                    <div className="flex items-center gap-3 sm:gap-4">
                        <div className="w-10 h-10 sm:w-14 sm:h-14 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl sm:rounded-[1.25rem] flex items-center justify-center shadow-xl shadow-blue-500/20">
                            <FileStack className="w-5 h-5 sm:w-7 sm:h-7 text-white" />
                        </div>
                        <div>
                            <h1 className="text-lg sm:text-2xl font-black text-slate-900 leading-none">
                                Coffre-Fort Numérique
                            </h1>
                        </div>
                    </div>

                    {/* Indicateur de stockage */}
                    <div className="flex items-center gap-3 sm:gap-4 bg-slate-50/80 px-4 sm:px-5 py-2.5 sm:py-3 rounded-xl sm:rounded-2xl border border-slate-100 shadow-inner">
                        <div className={`w-8 h-8 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl flex items-center justify-center shrink-0 ${percentage > 80 ? 'bg-red-50 text-red-600' :
                            percentage > 50 ? 'bg-orange-50 text-orange-600' :
                                'bg-blue-50 text-blue-600'
                            }`}>
                            <HardDrive className="w-4 h-4 sm:w-5 sm:h-5" />
                        </div>
                        <div className="space-y-1 sm:space-y-1.5 flex-1 sm:flex-initial">
                            <div className="flex items-center justify-between gap-2 sm:gap-4">
                                <span className="text-[10px] sm:text-xs font-black text-slate-900 uppercase whitespace-nowrap">
                                    {usedStorage.toFixed(1)} / {storageLimit} MB
                                </span>
                                <span className={`text-[9px] sm:text-[10px] font-black uppercase ${percentage > 80 ? 'text-red-500' : 'text-slate-400'
                                    }`}>
                                    {percentage.toFixed(0)}%
                                </span>
                            </div>
                            <div className="w-full sm:w-40 h-1.5 sm:h-2 bg-slate-200 rounded-full overflow-hidden">
                                <motion.div
                                    initial={{ width: 0 }}
                                    animate={{ width: `${Math.min(percentage, 100)}%` }}
                                    className={`h-full rounded-full transition-all duration-1000 ${percentage > 80 ? 'bg-red-500' :
                                        percentage > 50 ? 'bg-orange-500' :
                                            'bg-blue-600'
                                        }`}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

// Importation nécessaire pour l'animation
import { motion } from "framer-motion";
