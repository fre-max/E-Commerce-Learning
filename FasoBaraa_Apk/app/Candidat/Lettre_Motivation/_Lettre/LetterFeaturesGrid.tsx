"use client";

import { motion } from "framer-motion";
import { Feather, FileText, Layers, PenTool } from "lucide-react";

export const LetterFeaturesGrid = () => {
    const features = [
        {
            icon: Feather,
            title: "Formules de Politesse",
            description: "Plus d'erreurs de ton. Nos modèles intègrent automatiquement les formules consacrées et professionnelles.",
            color: "bg-purple-50 text-purple-600"
        },
        {
            icon: Layers,
            title: "3 Brouillons Intelligents",
            description: "Gérez jusqu'à 3 versions différentes (ex: Spontanée, Réponse à une offre, Relance) en parallèle.",
            color: "bg-blue-50 text-blue-600"
        },
        {
            icon: PenTool,
            title: "Signature Automatique",
            description: "Votre signature est apposée automatiquement en bas de page. Un détail qui fait toute la différence.",
            color: "bg-emerald-50 text-emerald-600"
        },
        {
            icon: FileText,
            title: "Structure Hybride",
            description: "Verrouillez l'en-tête et les salutations, ne modifiez que le corps du texte pour chaque offre.",
            color: "bg-orange-50 text-orange-600"
        }
    ];

    return (
        <section className="py-20">
            <div className="text-center mb-16">
                <h2 className="font-serif text-3xl font-bold text-slate-900 mb-4">
                    La lettre de motivation, <span className="italic text-slate-500">en moins pénible.</span>
                </h2>
                <p className="text-slate-600 max-w-2xl mx-auto">
                    Concentrez-vous sur le fond. Nous gérons la forme, la politesse et la structure pour vous.
                </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {features.map((feature, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        className="bg-white rounded-2xl p-6 border border-stone-200 shadow-sm hover:shadow-md transition-all"
                    >
                        <div className={`w-12 h-12 rounded-xl ${feature.color} flex items-center justify-center mb-4`}>
                            <feature.icon className="w-6 h-6" />
                        </div>
                        <h3 className="font-bold text-lg text-slate-900 mb-2">{feature.title}</h3>
                        <p className="text-slate-600 text-sm leading-relaxed">
                            {feature.description}
                        </p>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};
