"use client";

import { cvTemplates } from "@/app/Candidat/Mon_CV/_Mon_CV/_Core/Constant";
import { useCVHomeStore } from "@/app/Candidat/Mon_CV/_Mon_CV/_Core/useCVHomeStore";
import { motion } from "framer-motion";
import { ArrowRight, Filter, LayoutTemplate } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export const TempleteSection = () => {
    const [selectedFilter, setSelectedFilter] = useState("all");
    const { handlePreviewTemplate } = useCVHomeStore();

    const categories = [
        { id: "all", label: "Tous les modèles" },
        { id: "moderne", label: "Modernes" },
        { id: "classic", label: "Classiques" },
        { id: "creatif", label: "Créatifs" },
    ];

    // On utilise les 3 premiers templates réels pour la section principale
    const templates = cvTemplates.slice(0, 3);

    return (
        <section className="py-20">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
                <div>
                    <h2 className="font-serif text-3xl md:text-4xl font-bold text-slate-900 mb-4 flex items-center gap-3">
                        <LayoutTemplate className="w-8 h-8 text-slate-400" />
                        Modèles Professionnels
                    </h2>
                    <p className="text-slate-600 max-w-xl">
                        Des structures éprouvées par les recruteurs. Choisissez votre base, l'IA fera le reste.
                    </p>
                </div>

                <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                    {categories.map((cat) => (
                        <button
                            key={cat.id}
                            onClick={() => setSelectedFilter(cat.id)}
                            className={`px-4 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap border ${selectedFilter === cat.id
                                ? "bg-slate-900 text-white border-slate-900"
                                : "bg-white text-slate-600 border-stone-200 hover:border-slate-300"
                                }`}
                        >
                            {cat.label}
                        </button>
                    ))}
                </div>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
                {templates.map((template, index) => (
                    <motion.div
                        key={template.id}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        className="group cursor-pointer"
                        onClick={() => handlePreviewTemplate(template)}
                    >
                        <div className={`aspect-[3/4] rounded-2xl ${template.color} mb-6 relative overflow-hidden border border-stone-100 shadow-sm group-hover:shadow-md transition-all`}>
                            {/* Affichage de l'image du template */}
                            <img
                                src={template.src}
                                alt={template.name}
                                className="absolute inset-0 w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                                onError={(e) => {
                                    // Si l'image ne charge pas, on affiche le placeholder
                                    const target = e.target as HTMLImageElement;
                                    target.style.display = 'none';
                                }}
                            />

                            {/* Fallback text si l'image est manquante */}
                            <div className="absolute inset-0 flex items-center justify-center text-slate-300 font-serif text-4xl opacity-50 -z-10">
                                CV
                            </div>

                            {/* Overlay au survol */}
                            <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/10 transition-colors duration-300" />

                            <div className=" absolute bottom-4 left-4 right-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                                <button onClick={() => handlePreviewTemplate(template)} className="w-full py-3 bg-white text-slate-900 rounded-xl font-bold shadow-lg flex items-center justify-center gap-2">
                                    Utiliser ce modèle <ArrowRight className="w-4 h-4" />
                                </button>
                            </div>
                        </div>

                        <h3 className="font-bold text-lg text-slate-900">{template.name}</h3>
                        <p className="text-sm text-slate-500 capitalize">{template.category}</p>
                    </motion.div>
                ))}
            </div>

            <div className="text-center mt-12">
                <Link href="/Candidat/Mon_CV/Creation">
                    <button className="px-8 py-3 bg-white border border-stone-200 text-slate-600 rounded-full font-medium hover:bg-stone-50 transition-colors inline-flex items-center gap-2">
                        <Filter className="w-4 h-4" />
                        Voir toute la collection
                    </button>
                </Link>
            </div>
        </section>
    );
};
