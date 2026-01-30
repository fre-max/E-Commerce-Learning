//Template de lettre de motivation moderne avec design rouge

import { useLettreData } from "@/app/Candidat/Lettre_Motivation/_Lettre/_Core/useLettreData";
import { Calendar, Mail, MapPin, Phone } from "lucide-react";

export default function LettreMotivation() {
    const {
        Lettre_Personal_Info, Recipient_Info, Letter_Content,
        ActiveSectionHighlight, sectionsModifiability, isPreConfigMode
    } = useLettreData();

    // Format current date
    const currentDate = new Date().toLocaleDateString('fr-FR', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });

    const getModifiableClass = (id: string) => {
        if (!isPreConfigMode || !sectionsModifiability[id]) return "";
        return "border-2 border-dashed border-red-400/30 rounded-xl transition-all duration-300 hover:border-red-400/60";
    };

    const getHighlightClass = (id: string) => {
        return ActiveSectionHighlight === id
            ? "ring-2 ring-red-500/50 ring-offset-4 bg-red-50/30 rounded-lg transition-all duration-500 scale-[1.01]"
            : "transition-all duration-500";
    };

    return (
        <div className="min-h-screen bg-transparent flex items-center justify-center p-8">
            <div className="w-full max-w-4xl bg-white shadow-2xl rounded-2xl overflow-hidden relative">
                {/* Decorative Red Shape */}
                <div className="absolute top-0 right-0 w-80 h-80 bg-red-600 rounded-bl-full transform translate-x-24 -translate-y-12 opacity-90 z-0"></div>

                <div className="relative z-10 p-12">
                    {/* Header */}
                    <div className="flex justify-between items-start mb-12">
                        {/* Left - Your Info (Candidat) */}
                        <div className={`p-4 ${getHighlightClass('personal')} ${getModifiableClass('personal')}`}>
                            <h1 className="text-4xl font-black text-red-600 mb-1">
                                {Lettre_Personal_Info?.prenom?.toUpperCase()} {Lettre_Personal_Info?.nom?.toUpperCase()}
                            </h1>
                            <p className="text-sm font-semibold text-gray-600 mb-4">
                                {Lettre_Personal_Info?.profession || "Votre profession"}
                            </p>
                            <div className="space-y-2 text-xs text-gray-600">
                                {Lettre_Personal_Info?.adresse && (
                                    <div className="flex items-center gap-2">
                                        <MapPin size={14} className="text-red-600" />
                                        <span>{Lettre_Personal_Info.adresse}</span>
                                    </div>
                                )}
                                {Lettre_Personal_Info?.telephone && (
                                    <div className="flex items-center gap-2">
                                        <Phone size={14} className="text-red-600" />
                                        <span>{Lettre_Personal_Info.telephone}</span>
                                    </div>
                                )}
                                {Lettre_Personal_Info?.email && (
                                    <div className="flex items-center gap-2">
                                        <Mail size={14} className="text-red-600" />
                                        <span>{Lettre_Personal_Info.email}</span>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Right - Company Info (Destinataire) */}
                        <div className={`text-right p-4 ${getHighlightClass('recipient')} ${getModifiableClass('recipient')}`}>
                            <div className="mb-4">
                                <p className="text-sm font-bold text-gray-800">
                                    {Recipient_Info?.nom || "Nom du destinataire"}
                                </p>
                                <p className="text-xs text-gray-600">
                                    {Recipient_Info?.entreprise || "Nom de l'Entreprise"}
                                </p>
                                {Recipient_Info?.adresse && (
                                    <p className="text-xs text-gray-600">{Recipient_Info.adresse}</p>
                                )}
                                {Recipient_Info?.email && (
                                    <p className="text-xs text-gray-600">{Recipient_Info.email}</p>
                                )}
                            </div>
                            <div className="flex items-center justify-end gap-2 text-xs text-gray-600">
                                <Calendar size={14} className="text-red-600" />
                                <span>{currentDate}</span>
                            </div>
                        </div>
                    </div>

                    {/* Object & content */}
                    <div className={`p-4 ${getHighlightClass('content')} ${getModifiableClass('content')}`}>
                        {/* Object */}
                        <div className="mb-8">
                            <p className="text-sm font-bold text-gray-800">
                                <span className="text-red-600">Objet :</span> {Letter_Content?.objet || "Objet de la lettre"}
                            </p>
                        </div>

                        {/* Greeting */}
                        <div className="mb-6">
                            <p className="text-sm text-gray-800">
                                {Letter_Content?.salutation || "Madame, Monsieur,"}
                            </p>
                        </div>

                        {/* Content */}
                        <div className="space-y-4 text-sm text-gray-700 leading-relaxed">
                            {/* Introduction */}
                            {Letter_Content?.introduction && (
                                <p>{Letter_Content.introduction}</p>
                            )}

                            {/* Motivation */}
                            {Letter_Content?.motivation && (
                                <p>{Letter_Content.motivation}</p>
                            )}

                            {/* Compétences */}
                            {Letter_Content?.competences && (
                                <p>{Letter_Content.competences}</p>
                            )}

                            {/* Valeur Ajoutée */}
                            {Letter_Content?.valeurAjoutee && (
                                <p>{Letter_Content.valeurAjoutee}</p>
                            )}

                            {/* Conclusion */}
                            {Letter_Content?.conclusion && (
                                <p>{Letter_Content.conclusion}</p>
                            )}

                            {/* Signature finale */}
                            <p className="mt-8 font-semibold">
                                {Letter_Content?.signature || "Cordialement,"}
                            </p>
                        </div>
                    </div>

                    {/* Signature Area */}
                    <div className="mt-12 text-right">
                        <p className="text-sm font-bold text-gray-800 mb-8">
                            {Lettre_Personal_Info?.prenom} {Lettre_Personal_Info?.nom}
                        </p>
                        <p className="text-xs text-gray-500 italic">
                            P.J. : Curriculum Vitae
                        </p>
                    </div>
                </div>

                {/* Footer decoration */}
                <div className="absolute bottom-0 left-0 w-full h-1 bg-linear-to-r from-red-600 to-red-400 opacity-80 z-20"></div>
            </div>
        </div>
    );
}
