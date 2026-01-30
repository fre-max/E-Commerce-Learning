"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Eye, Lightbulb, Settings, Sparkles, X } from "lucide-react";
import { letterContentDemo } from "./_Core/Constant_Home";
import { useLettreStore } from "./_Core/useLettreStore";

/**
 * Modale de démonstration interactive des variables dynamiques.
 */
export const VariableDemoModal = () => {
    const {
        showVariableDemo,
        setShowVariableDemo,
        demoVariables,
        setDemoVariables
    } = useLettreStore();

    if (!showVariableDemo) return null;

    // Logique de remplissage de la lettre
    const letterFilled = letterContentDemo
        .replace(/{{destinataire}}/g, demoVariables.destinataire)
        .replace(/{{entreprise}}/g, demoVariables.entreprise)
        .replace(/{{poste}}/g, demoVariables.poste)
        .replace(/{{experience}}/g, "5")
        .replace(/{{secteur}}/g, "développement web")
        .replace(/{{competences}}/g, "React, Node.js, MongoDB")
        .replace(/{{date_disponibilite}}/g, "01/11/2025")
        .replace(/{{civilite}}/g, "Monsieur")
        .replace(
            /{{signature}}/g,
            "Abdoul Karim Ouédraogo\nDéveloppeur Full Stack\n+226 70 12 34 56"
        );

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm"
                onClick={() => setShowVariableDemo(false)}
            >
                <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.9, opacity: 0 }}
                    onClick={(e) => e.stopPropagation()}
                    className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden border border-white/20"
                >
                    <div className="bg-gradient-to-r from-green-600 to-orange-600 p-6 text-white">
                        <div className="flex items-center justify-between">
                            <h2 className="text-2xl font-bold flex items-center gap-2">
                                <Sparkles className="w-6 h-6 animate-pulse" />
                                Démo Interactive : Variables Dynamiques
                            </h2>
                            <button
                                onClick={() => setShowVariableDemo(false)}
                                className="p-2 hover:bg-white/20 rounded-xl transition-all"
                            >
                                <X className="w-6 h-6" />
                            </button>
                        </div>
                        <p className="mt-2 text-white/90 font-medium">
                            Modifiez les variables et voyez la lettre se personnaliser en temps réel
                        </p>
                    </div>

                    <div className="p-8 overflow-y-auto max-h-[calc(90vh-120px)] custom-scrollbar">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                            {/* Input Variables */}
                            <div className="space-y-6">
                                <h3 className="font-bold text-gray-900 mb-2 flex items-center gap-2 text-lg">
                                    <Settings className="w-5 h-5 text-green-600" />
                                    Modifiez les variables
                                </h3>
                                <div className="space-y-5">
                                    {[
                                        { label: "Destinataire", key: "destinataire", placeholder: "Ex: M. Sankara" },
                                        { label: "Entreprise", key: "entreprise", placeholder: "Ex: TechBF Solutions" },
                                        { label: "Poste", key: "poste", placeholder: "Ex: Développeur Full Stack" }
                                    ].map((field) => (
                                        <div key={field.key}>
                                            <label className="block text-xs font-bold text-gray-400 mb-2 uppercase tracking-wider">
                                                {field.label}
                                            </label>
                                            <input
                                                type="text"
                                                value={(demoVariables as any)[field.key]}
                                                onChange={(e) => setDemoVariables({ [field.key]: e.target.value })}
                                                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:bg-white transition-all outline-none"
                                                placeholder={field.placeholder}
                                            />
                                        </div>
                                    ))}

                                    <div className="bg-blue-50/50 rounded-2xl p-5 border border-blue-100">
                                        <p className="text-sm text-blue-800 flex items-start gap-3 leading-relaxed">
                                            <Lightbulb className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                                            <span>
                                                <strong>Astuce :</strong> Ces variables peuvent être
                                                auto-remplies depuis les offres d'emploi lors de la
                                                candidature !
                                            </span>
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Preview */}
                            <div className="flex flex-col h-full">
                                <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2 text-lg">
                                    <Eye className="w-5 h-5 text-green-600" />
                                    Aperçu en temps réel
                                </h3>
                                <div className="flex-1 bg-gray-50 rounded-2xl p-6 border border-gray-200 relative group">
                                    <div className="absolute top-4 right-4 bg-white px-2 py-1 rounded text-[10px] font-bold text-gray-400 uppercase tracking-tighter border border-gray-100 shadow-sm">
                                        Aperçu Dynamique
                                    </div>
                                    <pre className="whitespace-pre-wrap font-sans text-sm text-gray-700 leading-relaxed outline-none">
                                        {letterFilled}
                                    </pre>
                                </div>
                            </div>
                        </div>

                        <div className="mt-8 pt-8 border-t border-gray-100">
                            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                                <p className="text-sm text-gray-600 font-medium">
                                    🎯 <strong>Résultat :</strong> Changez 3 valeurs en 30
                                    secondes = Lettre 100% personnalisée !
                                </p>
                                <button className="w-full md:w-auto px-8 py-4 bg-green-600 hover:bg-green-700 text-white rounded-xl font-bold transition-all shadow-lg shadow-green-500/20 active:scale-95">
                                    Créer ma lettre maintenant
                                </button>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
};
