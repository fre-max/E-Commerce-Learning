"use client";

import { AlertCircle } from "lucide-react";
import { useDocumentStore } from "./_Core/useDocumentStore";

/**
 * Sidebar pour le filtrage par catégorie des documents.
 */
export const Sidebar = () => {
    const { categories, activeCategory, setActiveCategory } = useDocumentStore();

    return (
        <div className="w-72 flex-shrink-0 hidden lg:block">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-5 sticky top-24">
                <h3 className="text-[10px] font-black text-slate-400 mb-4 uppercase tracking-[0.2em]">
                    Catégories
                </h3>
                <div className="space-y-1.5">
                    {categories.map((cat) => (
                        <button
                            key={cat.id}
                            onClick={() => setActiveCategory(cat.id)}
                            className={`w-full flex items-center justify-between px-4 py-3.5 rounded-xl transition-all ${activeCategory === cat.id
                                    ? "bg-blue-600 text-white font-bold shadow-lg shadow-blue-500/25 scale-[1.02]"
                                    : "text-slate-600 hover:bg-slate-50 font-medium"
                                }`}
                        >
                            <div className="flex items-center gap-3">
                                <span className="text-xl">{cat.icon}</span>
                                <span className="text-sm">{cat.name}</span>
                            </div>
                            <span
                                className={`text-[10px] font-black px-2 py-1 rounded-lg ${activeCategory === cat.id
                                        ? "bg-white/20 text-white"
                                        : "bg-slate-100 text-slate-500"
                                    }`}
                            >
                                {cat.count}
                            </span>
                        </button>
                    ))}
                </div>

                <div className="mt-8 pt-6 border-t border-slate-100">
                    <div className="bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-100 rounded-2xl p-4">
                        <div className="flex gap-3">
                            <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                            <div>
                                <p className="text-xs font-black text-amber-900 mb-1 uppercase tracking-tight">
                                    Conseil Pro
                                </p>
                                <p className="text-[11px] text-amber-700 leading-relaxed font-medium">
                                    Gardez vos documents à jour (CNIB, Diplômes) pour maximiser vos chances de recrutement.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
