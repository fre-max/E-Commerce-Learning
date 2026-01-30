"use client";

import { CheckCircle, Edit2, Sparkles, Star, X } from "lucide-react";
import { useEmailStore } from "./_Core/useEmailStore";

/**
 * Modale d'aperçu d'un template d'email.
 * Permet de visualiser le contenu et les variables avant utilisation.
 */
export const TemplatePreviewModal = () => {
    const {
        selectedTemplate: template,
        setSelectedTemplate,
        setShowEditor,
        favoriteTemplates,
        toggleFavorite
    } = useEmailStore();

    if (!template) return null;

    const isFavorite = favoriteTemplates.includes(template.id);
    const handleClose = () => setSelectedTemplate(null);
    const handleUse = () => {
        setShowEditor(true);
        // On ne ferme pas forcément le template car l'éditeur en a besoin
    };

    return (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl max-w-5xl w-full shadow-2xl max-h-[90vh] overflow-y-auto">
                {/* Header */}
                <div className="sticky top-0 bg-white border-b border-slate-200 p-6 flex items-start justify-between z-10">
                    <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                            <div className="text-4xl">{template.thumbnail}</div>
                            <div>
                                <h2 className="text-2xl font-bold text-slate-900">
                                    {template.title}
                                </h2>
                                <p className="text-slate-600">{template.description}</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-2 mt-3">
                            <span className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm font-medium">
                                {template.category}
                            </span>
                            <span className="px-3 py-1 bg-purple-50 text-purple-700 rounded-full text-sm font-medium">
                                {template.tone}
                            </span>
                            <span className="flex items-center gap-1 text-sm text-slate-600">
                                <Star className="w-4 h-4 text-yellow-500 fill-current" />
                                {template.rating}/5 ({template.uses.toLocaleString()} utilisations)
                            </span>
                        </div>
                    </div>
                    <button
                        onClick={handleClose}
                        className="p-2 hover:bg-slate-100 rounded-lg transition-colors ml-4"
                    >
                        <X className="w-6 h-6 text-slate-600" />
                    </button>
                </div>

                {/* Content */}
                <div className="p-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        {/* Preview */}
                        <div>
                            <h3 className="text-lg font-bold text-slate-900 mb-3">
                                Aperçu du template
                            </h3>
                            <div className="bg-slate-50 border border-slate-200 rounded-xl p-6">
                                <div className="bg-white rounded-lg p-6 shadow-sm">
                                    <div className="mb-4 pb-4 border-b border-slate-200">
                                        <p className="text-xs text-slate-500 mb-1 uppercase tracking-wider font-bold">Objet</p>
                                        <p className="font-bold text-slate-900">
                                            Candidature pour le poste de{" "}
                                            <span className="bg-yellow-100 px-1">[Poste]</span>
                                        </p>
                                    </div>
                                    <div className="prose prose-sm max-w-none">
                                        <div className="whitespace-pre-line text-slate-700 leading-relaxed">
                                            {template.preview.split(/(\[.*?\])/g).map((part, idx) =>
                                                part.match(/\[.*?\]/) ? (
                                                    <span
                                                        key={idx}
                                                        className="bg-yellow-100 px-1 font-bold text-blue-600"
                                                    >
                                                        {part}
                                                    </span>
                                                ) : (
                                                    <span key={idx}>{part}</span>
                                                )
                                            )}
                                        </div>
                                        <div className="mt-4 text-slate-700">Cordialement,</div>
                                        <div className="font-bold text-slate-900">
                                            <span className="bg-yellow-100 px-1">[Votre nom]</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="mt-4 bg-blue-50 border border-blue-200 rounded-lg p-4">
                                <div className="flex gap-2">
                                    <Sparkles className="w-5 h-5 text-blue-600 flex-shrink-0" />
                                    <div>
                                        <p className="text-sm font-bold text-blue-900 mb-1">
                                            Zones personnalisables
                                        </p>
                                        <p className="text-xs text-blue-700">
                                            Les zones surlignées seront automatiquement remplies
                                            avec vos informations lors de la création.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Info & Advice */}
                        <div>
                            <h3 className="text-lg font-bold text-slate-900 mb-3">
                                Informations & Conseils
                            </h3>
                            <div className="space-y-4">
                                <div className="bg-slate-50 rounded-lg p-4 border border-slate-200">
                                    <h4 className="font-bold text-slate-900 mb-2">
                                        Quand utiliser ce template ?
                                    </h4>
                                    <p className="text-sm text-slate-700 leading-relaxed">
                                        Idéal pour une candidature spontanée auprès d'entreprises
                                        qui ne publient pas activement d'offres. Permet de démontrer
                                        votre proactivité.
                                    </p>
                                </div>

                                <div className="bg-slate-50 rounded-lg p-4 border border-slate-200">
                                    <h4 className="font-bold text-slate-900 mb-2 text-sm uppercase tracking-wider">
                                        Variables disponibles
                                    </h4>
                                    <div className="flex flex-wrap gap-2">
                                        {[
                                            "[Votre nom]",
                                            "[Poste]",
                                            "[Entreprise]",
                                            "[Date]",
                                            "[Formation]",
                                            "[Expérience]",
                                        ].map((variable) => (
                                            <span
                                                key={variable}
                                                className="px-2 py-1 bg-white border border-slate-200 rounded text-[11px] font-mono font-bold text-blue-600"
                                            >
                                                {variable}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                <div className="bg-green-50 rounded-lg p-4 border border-green-100">
                                    <div className="flex items-start gap-2">
                                        <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                                        <div>
                                            <h4 className="font-bold text-green-900 mb-1">
                                                Conseils d'expert
                                            </h4>
                                            <ul className="text-sm text-green-700 space-y-2">
                                                <li className="flex gap-2">
                                                    <span className="text-green-500">•</span>
                                                    Personnalisez avec des détails concrets sur l'entreprise.
                                                </li>
                                                <li className="flex gap-2">
                                                    <span className="text-green-500">•</span>
                                                    Mentionnez une de leurs récentes réalisations.
                                                </li>
                                                <li className="flex gap-2">
                                                    <span className="text-green-500">•</span>
                                                    Soyez bref et allez droit au but.
                                                </li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="sticky bottom-0 bg-slate-50 border-t border-slate-200 p-6 flex flex-col md:flex-row items-center justify-between rounded-b-2xl gap-4">
                    <button
                        onClick={() => toggleFavorite(template.id)}
                        className={`w-full md:w-auto px-6 py-3 rounded-xl font-bold transition-all flex items-center justify-center gap-2 border-2 ${isFavorite
                                ? "bg-red-50 text-red-600 border-red-100"
                                : "bg-white border-slate-200 text-slate-700 hover:border-red-200 hover:text-red-500"
                            }`}
                    >
                        <Star
                            className={`w-5 h-5 ${isFavorite ? "fill-current" : ""}`}
                        />
                        {isFavorite ? "Retiré des favoris" : "Ajouter aux favoris"}
                    </button>
                    <div className="flex w-full md:w-auto gap-3">
                        <button
                            onClick={handleClose}
                            className="flex-1 md:flex-none px-6 py-3 bg-white border-2 border-slate-200 text-slate-700 rounded-xl font-bold hover:bg-slate-100 transition-colors"
                        >
                            Fermer
                        </button>
                        <button
                            onClick={handleUse}
                            className="flex-1 md:flex-none px-8 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl font-bold hover:from-blue-700 hover:to-blue-800 transition-all shadow-lg shadow-blue-500/30 flex items-center justify-center gap-2"
                        >
                            <Edit2 className="w-5 h-5" />
                            Utiliser ce template
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};
