"use client";

import { motion } from "framer-motion";
import { Bot, ChevronRight, Wand2 } from "lucide-react";
import Link from "next/link";

export const PreConfigCard = () => {
    return (
        <section className="grid md:grid-cols-2 gap-12 items-center mb-20 bg-white rounded-3xl p-8 md:p-12 border border-stone-100 shadow-sm relative overflow-hidden">
            {/* Background Decor */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-orange-50 rounded-bl-full z-0 opacity-50" />

            <div className="relative z-10">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 text-white text-xs font-bold uppercase tracking-wider mb-6">
                    <Bot className="w-3 h-3" />
                    Technologie IA
                </div>

                <h2 className="font-serif text-4xl font-bold text-slate-900 mb-6">
                    L'intelligence artificielle <br /> au service de votre carrière.
                </h2>

                <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                    Notre algorithme analyse les offres d'emploi et adapte votre CV en temps réel. Mots-clés, structure, compétences : tout est optimisé pour maximiser vos chances d'entretien.
                </p>

                <ul className="space-y-4 mb-8">
                    {[
                        "Analyse sémantique des offres",
                        "Rédaction assistée par GPT-4",
                        "Score de compatibilité (ATS)"
                    ].map((item, i) => (
                        <li key={i} className="flex items-center gap-3 text-slate-700 font-medium">
                            <div className="w-6 h-6 rounded-full bg-green-100 text-green-600 flex items-center justify-center">
                                <Wand2 className="w-3 h-3" />
                            </div>
                            {item}
                        </li>
                    ))}
                </ul>

                <Link href="/Candidat/Mon_CV/Creation">
                    <button className="flex items-center gap-2 text-slate-900 font-bold border-b-2 border-slate-900 pb-1 hover:text-slate-600 hover:border-slate-600 transition-all">
                        Découvrir la technologie <ChevronRight className="w-4 h-4" />
                    </button>
                </Link>
            </div>

            <div className="relative">
                <div className="aspect-square rounded-2xl bg-stone-100 border border-stone-200 p-8 flex items-center justify-center relative overflow-hidden group">
                    {/* Abstract Visual */}
                    <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" />
                    <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                        className="w-48 h-48 border-2 border-dashed border-slate-300 rounded-full flex items-center justify-center"
                    >
                        <div className="w-32 h-32 bg-white rounded-full shadow-lg flex items-center justify-center">
                            <Bot className="w-12 h-12 text-slate-900" />
                        </div>
                    </motion.div>

                    {/* Floating cards */}
                    <motion.div
                        animate={{ y: [0, -10, 0] }}
                        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute top-10 right-10 bg-white p-4 rounded-xl shadow-lg border border-stone-100 max-w-[150px]"
                    >
                        <div className="h-2 w-12 bg-slate-200 rounded mb-2" />
                        <div className="h-2 w-20 bg-slate-100 rounded" />
                    </motion.div>

                    <motion.div
                        animate={{ y: [0, 10, 0] }}
                        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                        className="absolute bottom-10 left-10 bg-slate-900 p-4 rounded-xl shadow-lg text-white max-w-[150px]"
                    >
                        <div className="flex items-center gap-2 mb-2">
                            <div className="w-2 h-2 rounded-full bg-green-400" />
                            <span className="text-xs font-bold">Optimisé</span>
                        </div>
                        <div className="text-2xl font-bold font-serif">98%</div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};
