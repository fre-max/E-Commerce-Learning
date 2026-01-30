"use client";

import { Sparkles, Target, Zap } from "lucide-react";
import Link from "next/link";

export const CVCompleteSection = () => {
    return (
        <section className="py-20">
            <div className="grid lg:grid-cols-3 gap-8">
                {/* Grande Carte - Gauche */}
                <div className="lg:col-span-2 bg-white rounded-3xl p-10 shadow-sm border border-stone-100 overflow-hidden relative group hover:shadow-xl transition-all duration-500">
                    <div className="relative z-10 max-w-lg">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-bold uppercase tracking-wider mb-6">
                            <Sparkles className="w-3 h-3" />
                            Premium Features
                        </div>
                        <h3 className="font-serif text-4xl font-bold text-slate-900 mb-6">
                            L'éditeur de CV <br />
                            <span className="text-slate-400 italic">réinventé pour vous.</span>
                        </h3>
                        <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                            Plus qu'un simple éditeur, un véritable assistant de carrière.
                            Mise en page automatique, suggestions de contenu et optimisation PDF instantanée.
                        </p>

                        <div className="flex flex-wrap gap-4">
                            <Link href="/Candidat/Mon_CV/Creation">
                                <button className="px-6 py-3 bg-slate-900 text-white rounded-full font-bold hover:bg-slate-800 transition-colors">
                                    Créer mon CV
                                </button>
                            </Link>
                        </div>
                    </div>

                    {/* Illustration abstraite */}
                    <div className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-1/3 w-96 h-96 bg-orange-50 rounded-full blur-3xl opacity-50 group-hover:scale-110 transition-transform duration-700" />
                    <div className="absolute bottom-0 right-0 w-64 h-64 bg-slate-50 rounded-tl-full z-0" />
                </div>

                {/* Colonne Droite - Bento Cards */}
                <div className="space-y-8">
                    <div className="bg-white rounded-3xl p-8 shadow-sm border border-stone-100 h-full flex flex-col justify-between hover:border-orange-200 transition-colors">
                        <div className="w-12 h-12 bg-orange-100 rounded-2xl flex items-center justify-center text-orange-600 mb-6">
                            <Zap className="w-6 h-6" />
                        </div>
                        <div>
                            <h4 className="font-bold text-xl text-slate-900 mb-2">Rapidité Extrême</h4>
                            <p className="text-slate-600 text-sm">Créez un CV complet en moins de 5 minutes chrono.</p>
                        </div>
                    </div>

                    <div className="bg-slate-900 rounded-3xl p-8 shadow-lg text-white h-full flex flex-col justify-between relative overflow-hidden group">
                        <div className="relative z-10">
                            <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center text-white mb-6 backdrop-blur-sm">
                                <Target className="w-6 h-6" />
                            </div>
                            <h4 className="font-bold text-xl mb-2">ATS Friendly</h4>
                            <p className="text-slate-300 text-sm">Optimisé pour passer les filtres des robots recruteurs.</p>
                        </div>
                        <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-blue-500/20 rounded-full blur-2xl group-hover:bg-blue-500/30 transition-colors" />
                    </div>
                </div>
            </div>

            {/* Bandeau Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-8">
                {[
                    { label: "Utilisateurs", value: "10k+" },
                    { label: "CVs Créés", value: "25k+" },
                    { label: "Recrutements", value: "85%" },
                    { label: "Satisfaction", value: "4.9/5" }
                ].map((stat, i) => (
                    <div key={i} className="bg-[#FAFAF9] rounded-2xl p-6 text-center border border-stone-200">
                        <div className="font-serif text-3xl font-bold text-slate-900 mb-1">{stat.value}</div>
                        <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">{stat.label}</div>
                    </div>
                ))}
            </div>
        </section>
    );
};
