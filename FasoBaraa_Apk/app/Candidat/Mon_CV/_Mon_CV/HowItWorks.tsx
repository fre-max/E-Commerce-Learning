"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Edit3, FileOutput } from "lucide-react";

export const HowItWorks = () => {
    const steps = [
        {
            step: "01",
            title: "Renseignez votre profil",
            description: "Entrez vos informations clés une seule fois. Notre système centralise tout.",
            icon: Edit3,
        },
        {
            step: "02",
            title: "Choisissez un modèle",
            description: "Une galerie de templates épurés et modernes, conçus pour les recruteurs.",
            icon: CheckCircle2,
        },
        {
            step: "03",
            title: "Exportez en PDF",
            description: "Obtenez un CV parfaitement formaté, prêt à l'emploi, en un clic.",
            icon: FileOutput,
        },
    ];

    return (
        <section className="py-20 md:py-32 border-t border-stone-200">
            <div className="text-center mb-24">
                <h2 className="font-serif text-4xl md:text-5xl font-bold text-slate-900 mb-6">
                    Simple. Rapide. Efficace.
                </h2>
                <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                    Une approche sans friction pour créer un CV qui fait la différence.
                </p>
            </div>

            <div className="grid md:grid-cols-3 gap-12 relative px-4">
                {/* Ligne de connexion (Desktop uniquement) */}
                <div className="hidden md:block absolute top-[60px] left-0 w-full h-px bg-stone-200 -z-10" />

                {steps.map((item, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.2 }}
                        className="flex flex-col items-center text-center bg-[#FAFAF9]" // Masque la ligne
                    >
                        <div className="w-32 h-32 flex items-center justify-center bg-white rounded-full border border-stone-200 shadow-sm mb-8 relative">
                            <span className="font-serif text-4xl text-slate-900 font-bold">{item.step}</span>
                        </div>

                        <h3 className="text-2xl font-bold text-slate-900 mb-4">{item.title}</h3>
                        <p className="text-slate-600 leading-relaxed max-w-xs">{item.description}</p>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};
