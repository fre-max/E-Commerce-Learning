"use client";

import { motion } from "framer-motion";
import { CheckSquare, Edit, Layers, Lock, PenTool, ToggleLeft } from "lucide-react";

export const FeaturesGrid = () => {
    const features = [
        {
            icon: ToggleLeft,
            title: "Contrôle Total",
            description: "Décidez pour CHAQUE section (Infos, Expériences, Formations...) si elle reste fixe ou modifiable par offre.",
            color: "bg-blue-50 text-blue-600"
        },
        {
            icon: Layers,
            title: "Adaptation Ciblée",
            description: "Pour chaque candidature, ajustez uniquement les blocs que vous avez définis comme modulables.",
            color: "bg-orange-50 text-orange-600"
        },
        {
            icon: PenTool,
            title: "Signature & Date",
            description: "Ajoutez automatiquement votre signature et la date du jour avant l'export PDF final.",
            color: "bg-emerald-50 text-emerald-600"
        },
        {
            icon: Lock,
            title: "Base Solide",
            description: "Vos informations clés restent verrouillées pour éviter les erreurs de ressaisie.",
            color: "bg-purple-50 text-purple-600"
        }
    ];

    return (
        <section className="py-20 md:py-32">
            <div className="text-center mb-20">
                <h2 className="font-serif text-3xl md:text-5xl font-bold text-slate-900 mb-6">
                    Le concept du "CV Pré-configuré"
                </h2>
                <p className="text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
                    Ne repartez jamais de zéro. Créez un profil maître, verrouillez ce qui ne bouge pas, et adaptez le reste à la volée.
                </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                {features.map((feature, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        className="bg-white rounded-2xl p-8 border border-stone-200 shadow-sm hover:shadow-lg transition-all group"
                    >
                        <div className={`w-14 h-14 rounded-xl ${feature.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                            <feature.icon className="w-7 h-7" />
                        </div>
                        <h3 className="font-bold text-xl text-slate-900 mb-3">{feature.title}</h3>
                        <p className="text-slate-600 text-sm leading-relaxed">
                            {feature.description}
                        </p>
                    </motion.div>
                ))}
            </div>

            {/* Visualisation statique / dynamique */}
            <div className="mt-20 p-8 md:p-12 bg-stone-100 rounded-3xl border border-stone-200">
                <div className="flex flex-col md:flex-row items-center gap-12">
                    <div className="flex-1 space-y-6">
                        <h3 className="font-serif text-3xl font-bold text-slate-900">
                            Statique ou Dynamique ? C'est vous le chef.
                        </h3>
                        <p className="text-slate-600 text-lg">
                            Un CV n'est pas monolithique. Vous voulez peut-être toujours afficher le même diplôme, mais changer la mise en avant de vos compétences selon le poste ? C'est possible.
                        </p>
                        <ul className="space-y-3">
                            <li className="flex items-center gap-3">
                                <CheckSquare className="w-5 h-5 text-slate-400" />
                                <span className="text-slate-500 line-through decoration-slate-400">Refaire son CV à chaque fois</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <CheckSquare className="w-5 h-5 text-slate-900" />
                                <span className="font-bold text-slate-900">Configurer sa stratégie une seule fois</span>
                            </li>
                        </ul>
                    </div>

                    {/* Mini Mockup Visuel */}
                    <div className="flex-1 w-full max-w-md bg-white rounded-xl shadow-xl p-6 border border-stone-200 relative">
                        <div className="absolute -top-3 -right-3 bg-red-100 text-red-600 px-3 py-1 rounded-full text-xs font-bold border border-red-200">
                            Exemple
                        </div>
                        <div className="space-y-4">
                            <div className="p-3 bg-stone-50 rounded-lg border border-stone-200 flex justify-between items-center opacity-70">
                                <span className="text-sm font-bold text-slate-500">Info Personnelles</span>
                                <Lock className="w-4 h-4 text-slate-400" />
                            </div>
                            <div className="p-3 bg-blue-50 rounded-lg border border-blue-200 flex justify-between items-center">
                                <span className="text-sm font-bold text-blue-700">Expériences</span>
                                <Edit className="w-4 h-4 text-blue-500" />
                            </div>
                            <div className="p-3 bg-stone-50 rounded-lg border border-stone-200 flex justify-between items-center opacity-70">
                                <span className="text-sm font-bold text-slate-500">Formations</span>
                                <Lock className="w-4 h-4 text-slate-400" />
                            </div>
                            <div className="p-3 bg-blue-50 rounded-lg border border-blue-200 flex justify-between items-center">
                                <span className="text-sm font-bold text-blue-700">Compétences</span>
                                <Edit className="w-4 h-4 text-blue-500" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
