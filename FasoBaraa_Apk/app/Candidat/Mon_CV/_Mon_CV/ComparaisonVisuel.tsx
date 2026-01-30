"use client";

import { Check, X } from "lucide-react";

export const ComparaisonVisuel = () => {
    return (
        <section className="py-20 text-center">
            <h2 className="font-serif text-3xl md:text-5xl font-bold text-slate-900 mb-4">
                Pourquoi changer ?
            </h2>
            <p className="text-slate-600 mb-16 text-lg">La différence est dans les détails.</p>

            <div className="grid md:grid-cols-2 gap-0 max-w-4xl mx-auto border border-stone-200 rounded-3xl overflow-hidden shadow-sm bg-white">
                {/* Colonne Classique */}
                <div className="p-12 bg-stone-50 border-b md:border-b-0 md:border-r border-stone-200">
                    <h3 className="font-bold text-slate-500 mb-8 uppercase tracking-widest text-sm">Approche Classique</h3>
                    <ul className="space-y-6 text-left max-w-xs mx-auto">
                        <li className="flex gap-4 text-slate-400">
                            <X className="w-5 h-5 shrink-0" />
                            <span>Mise en page manuelle fastidieuse</span>
                        </li>
                        <li className="flex gap-4 text-slate-400">
                            <X className="w-5 h-5 shrink-0" />
                            <span>Incompatible avec les ATS</span>
                        </li>
                        <li className="flex gap-4 text-slate-400">
                            <X className="w-5 h-5 shrink-0" />
                            <span>Design amateur ou daté</span>
                        </li>
                        <li className="flex gap-4 text-slate-400">
                            <X className="w-5 h-5 shrink-0" />
                            <span>Difficile à mettre à jour</span>
                        </li>
                    </ul>
                </div>

                {/* Colonne Moderne */}
                <div className="p-12 bg-white relative">
                    <div className="absolute top-0 right-0 bg-slate-900 text-white text-xs font-bold px-3 py-1 rounded-bl-xl">
                        RECOMMANDÉ
                    </div>
                    <h3 className="font-bold text-slate-900 mb-8 uppercase tracking-widest text-sm">FasoBaraa Editor</h3>
                    <ul className="space-y-6 text-left max-w-xs mx-auto">
                        <li className="flex gap-4 text-slate-900 font-medium">
                            <Check className="w-5 h-5 text-green-500 shrink-0" />
                            <span>Design automatique & professionnel</span>
                        </li>
                        <li className="flex gap-4 text-slate-900 font-medium">
                            <Check className="w-5 h-5 text-green-500 shrink-0" />
                            <span>100% Compatible ATS</span>
                        </li>
                        <li className="flex gap-4 text-slate-900 font-medium">
                            <Check className="w-5 h-5 text-green-500 shrink-0" />
                            <span>Modèles modernes à fort impact</span>
                        </li>
                        <li className="flex gap-4 text-slate-900 font-medium">
                            <Check className="w-5 h-5 text-green-500 shrink-0" />
                            <span>Mises à jour en un clic</span>
                        </li>
                    </ul>
                </div>
            </div>
        </section>
    );
};
