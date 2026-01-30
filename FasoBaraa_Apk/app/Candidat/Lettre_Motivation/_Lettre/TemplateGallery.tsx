"use client";

import { motion } from "framer-motion";
import { ArrowRight, Filter, LayoutTemplate } from "lucide-react";
import { useRouter } from "next/navigation";
import { categories } from "./_Core/Constant_Home";
import { useLettre_PreConfig_General_Info, useLettrePreConfig_1, useLettrePreConfig_2, useLettrePreConfig_3 } from "./_Core/LettrePreConfigStore";
import { useLettreStore } from "./_Core/useLettreStore";

/**
 * Galerie de templates de lettres de motivation avec filtrage.
 * Style: Clean Gallery (Landaa.io)
 */
export const TemplateGallery = () => {
    const { selectedFilter, setSelectedFilter, getFilteredTemplates } = useLettreStore();
    const router = useRouter();
    const { GeneralLettreInfo } = useLettre_PreConfig_General_Info();
    const l1 = useLettrePreConfig_1();
    const l2 = useLettrePreConfig_2();
    const l3 = useLettrePreConfig_3();

    const filteredTemplates = getFilteredTemplates();

    const handleUseTemplate = (template: any) => {
        if (GeneralLettreInfo.PreConfigUse && GeneralLettreInfo.CurrentUseEmplacement !== "null") {
            const activeStore = GeneralLettreInfo.CurrentUseEmplacement === "1" ? l1
                : GeneralLettreInfo.CurrentUseEmplacement === "2" ? l2
                    : l3;

            if (activeStore) {
                activeStore.ChangeLettreState({
                    templateId: template.id.toString(),
                    templateName: template.name,
                });
            }
        }
        const templateKey = `Lettre_${template.id}`;
        router.push(`/Candidat/Lettre_Motivation/${templateKey}`);
    };

    return (
        <section className="py-20 border-t border-stone-200">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
                <div>
                    <h2 className="font-serif text-3xl md:text-4xl font-bold text-slate-900 mb-4 flex items-center gap-3">
                        <LayoutTemplate className="w-8 h-8 text-slate-400" />
                        Modèles de Lettres
                    </h2>
                    <p className="text-slate-600 max-w-xl">
                        Des structures éprouvées pour capter l'attention sans en faire trop.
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

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredTemplates.map((template, index) => (
                    <motion.div
                        key={template.id}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        className="group cursor-pointer bg-white rounded-2xl p-6 border border-stone-200 shadow-sm hover:shadow-lg transition-all"
                    >
                        {/* Header Template */}
                        <div className="flex items-start justify-between mb-6">
                            <div className="w-12 h-12 bg-stone-50 rounded-xl flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                                {template.icon}
                            </div>
                            {template.premium && (
                                <span className="px-2 py-1 bg-amber-100 text-amber-700 text-[10px] font-bold uppercase tracking-wider rounded-full">
                                    Premium
                                </span>
                            )}
                        </div>

                        <h3 className="font-serif font-bold text-xl text-slate-900 mb-2">{template.name}</h3>
                        <p className="text-slate-500 text-sm mb-6 line-clamp-2">
                            Un style {template.tone.toLowerCase()} idéal pour les candidatures spontanées ou détaillées.
                        </p>

                        <button
                            onClick={() => handleUseTemplate(template)}
                            className="w-full py-3 bg-white border border-stone-200 text-slate-900 rounded-xl font-bold hover:bg-slate-900 hover:text-white transition-all flex items-center justify-center gap-2"
                        >
                            Choisir ce style <ArrowRight className="w-4 h-4" />
                        </button>
                    </motion.div>
                ))}
            </div>

            <div className="text-center mt-12">
                <button className="px-8 py-3 bg-stone-100 text-slate-600 rounded-full font-medium hover:bg-stone-200 transition-colors inline-flex items-center gap-2">
                    <Filter className="w-4 h-4" />
                    Voir toute la collection
                </button>
            </div>
        </section>
    );
};
