"use client";

import { motion } from "framer-motion";
import { Clock, Layout, MousePointerClick, Paperclip } from "lucide-react";

export const EmailFeaturesGrid = () => {
    const features = [
        {
            icon: Layout,
            title: "Design Pro & Épuré",
            description: "Des templates structurés pour faciliter la lecture sur mobile et ordinateur. Marquez les esprits dès l'ouverture.",
            color: "bg-blue-50 text-blue-600"
        },
        {
            icon: Paperclip,
            title: "Pièces Jointes Auto",
            description: "Votre CV et Lettre de motivation sont automatiquement attachés. N'oubliez plus jamais vos documents.",
            color: "bg-purple-50 text-purple-600"
        },
        {
            icon: Clock,
            title: "Relance Intelligente",
            description: "Des modèles spécifiques pour relancer poliment un recruteur sans paraître insistant.",
            color: "bg-orange-50 text-orange-600"
        },
        {
            icon: MousePointerClick,
            title: "Action Directe",
            description: "Des appels à l'action clairs (CTA) pour inciter le recruteur à ouvrir votre dossier complet.",
            color: "bg-emerald-50 text-emerald-600"
        }
    ];

    return (
        <section className="py-20">
            <div className="text-center mb-16">
                <h2 className="font-serif text-3xl font-bold text-slate-900 mb-4">
                    Ne laissez pas votre mail <span className="italic text-slate-500">se perdre dans la masse.</span>
                </h2>
                <p className="text-slate-600 max-w-2xl mx-auto">
                    Le premier contact est décisif. Optimisez vos taux d'ouverture et de réponse avec nos structures éprouvées.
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
