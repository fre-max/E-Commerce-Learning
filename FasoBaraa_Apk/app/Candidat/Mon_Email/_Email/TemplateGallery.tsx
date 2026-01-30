"use client";

import { motion } from "framer-motion";
import { ArrowRight, LayoutTemplate, Search } from "lucide-react";
import { categories } from "./_Core/Constant";
import { useEmailStore } from "./_Core/useEmailStore";

/**
 * Galerie des templates avec recherche et filtrage par catégorie.
 * Style: Clean Gallery (Landaa.io)
 */
export const TemplateGallery = () => {
    const {
        searchQuery,
        setSearchQuery,
        selectedCategory,
        setSelectedCategory,
        getFilteredTemplates,
        setSelectedTemplate,
        setShowEditor
    } = useEmailStore();

    const filteredTemplates = getFilteredTemplates();

    const handleUseTemplate = (template: any) => {
        setSelectedTemplate(template);
        setShowEditor(true);
    };

    return (
        <section className="py-20 border-t border-stone-200">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
                <div>
                    <h2 className="font-serif text-3xl md:text-4xl font-bold text-slate-900 mb-4 flex items-center gap-3">
                        <LayoutTemplate className="w-8 h-8 text-slate-400" />
                        Modèles d'Emails
                    </h2>
                    <p className="text-slate-600 max-w-xl">
                        Des messages percutants pour chaque étape du recrutement.
                    </p>
                </div>

                {/* Filters */}
                <div className="flex flex-col sm:flex-row gap-4">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <input
                            type="text"
                            placeholder="Rechercher..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="pl-9 pr-4 py-2 bg-white border border-stone-200 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent min-w-[200px]"
                        />
                    </div>
                    <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                        {categories.map((cat) => (
                            <button
                                key={cat.id}
                                onClick={() => setSelectedCategory(cat.id)}
                                className={`px-4 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap border ${selectedCategory === cat.id
                                    ? "bg-slate-900 text-white border-slate-900"
                                    : "bg-white text-slate-600 border-stone-200 hover:border-slate-300"
                                    }`}
                            >
                                {cat.name}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Templates Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredTemplates.map((template, index) => (
                    <motion.div
                        key={template.id}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        className="group bg-white rounded-2xl p-6 border border-stone-200 shadow-sm hover:shadow-lg transition-all flex flex-col"
                    >
                        <h3 className="font-serif font-bold text-xl text-slate-900 mb-2">{template.title}</h3>
                        <p className="text-slate-500 text-sm mb-6 line-clamp-3 grow">
                            {template.preview}
                        </p>

                        <div className="mt-auto pt-6 border-t border-stone-100">
                            <button
                                onClick={() => handleUseTemplate(template)}
                                className="w-full py-3 bg-white border border-stone-200 text-slate-900 rounded-xl font-bold hover:bg-slate-900 hover:text-white transition-all flex items-center justify-center gap-2"
                            >
                                Utiliser ce modèle <ArrowRight className="w-4 h-4" />
                            </button>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Empty State */}
            {filteredTemplates.length === 0 && (
                <div className="text-center py-20 bg-stone-50 rounded-3xl border border-stone-200 mt-8">
                    <LayoutTemplate className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                    <p className="text-slate-600 font-bold text-lg">
                        Aucun résultat pour "{searchQuery}"
                    </p>
                    <button
                        onClick={() => { setSearchQuery(""); setSelectedCategory("all"); }}
                        className="mt-4 text-slate-900 underline font-medium hover:text-blue-600"
                    >
                        Réinitialiser la recherche
                    </button>
                </div>
            )}
        </section>
    );
};
