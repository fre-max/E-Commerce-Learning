// //Template de lettre de motivation créative avec design bleu-indigo-violet
import { useLettreData } from "@/app/Candidat/Lettre_Motivation/_Lettre/_Core/useLettreData";
import {
    Briefcase,
    Building2,
    Mail,
    MapPin,
    Phone,
    Sparkles,
    Target,
    User,
} from "lucide-react";

export default function LettreMotivationCreative() {
    const { Lettre_Personal_Info, Recipient_Info, Letter_Content } = useLettreData();

    // Format current date
    const currentDate = new Date().toLocaleDateString('fr-FR', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });

    return (
        <div className="min-h-screen bg-linear-to-br from-slate-100 to-blue-50 flex items-center justify-center p-8">
            <div className="w-full max-w-5xl">
                {/* Main Card */}
                <div className="bg-white shadow-2xl rounded-3xl overflow-hidden">
                    {/* Header Section with Gradient */}
                    <div className="bg-linear-to-r from-blue-600 via-indigo-600 to-purple-600 p-8 relative overflow-hidden">
                        <div className="absolute inset-0 opacity-10">
                            <div className="absolute top-0 left-0 w-64 h-64 bg-white rounded-full -translate-x-32 -translate-y-32"></div>
                            <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full translate-x-32 translate-y-32"></div>
                        </div>

                        <div className="relative z-10 flex items-center justify-between">
                            <div>
                                <h1 className="text-5xl font-black text-white mb-2">
                                    LETTRE DE
                                </h1>
                                <h1 className="text-5xl font-black text-white mb-4">
                                    MOTIVATION
                                </h1>
                                <div className="flex items-center gap-2 text-white/90 text-sm">
                                    <User size={16} />
                                    <span className="font-semibold">{Lettre_Personal_Info?.prenom} {Lettre_Personal_Info?.nom}</span>
                                    <span className="mx-2">•</span>
                                    <Briefcase size={16} />
                                    <span>{Lettre_Personal_Info?.profession || "Votre profession"}</span>
                                </div>
                            </div>

                            <div className="w-32 h-32 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center border-4 border-white/30">
                                <span className="text-5xl font-black text-white">
                                    {Lettre_Personal_Info?.prenom?.charAt(0) || ""}{Lettre_Personal_Info?.nom?.charAt(0) || ""}
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Info Cards Section */}
                    <div className="grid grid-cols-2 gap-4 p-8 pb-6 bg-linear-to-b from-gray-50 to-white">
                        {/* Candidate Info Card */}
                        <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
                            <div className="flex items-center gap-2 mb-4">
                                <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                                    <User size={16} className="text-blue-600" />
                                </div>
                                <h3 className="font-bold text-gray-800">Candidat(e)</h3>
                            </div>
                            <div className="space-y-2 text-sm">
                                <p className="font-bold text-gray-900">{Lettre_Personal_Info?.prenom} {Lettre_Personal_Info?.nom}</p>
                                {Lettre_Personal_Info?.adresse && (
                                    <div className="flex items-start gap-2 text-gray-600">
                                        <MapPin
                                            size={14}
                                            className="mt-1 shrink-0 text-blue-600"
                                        />
                                        <span>{Lettre_Personal_Info.adresse}</span>
                                    </div>
                                )}
                                {Lettre_Personal_Info?.telephone && (
                                    <div className="flex items-center gap-2 text-gray-600">
                                        <Phone size={14} className="text-blue-600" />
                                        <span>{Lettre_Personal_Info.telephone}</span>
                                    </div>
                                )}
                                {Lettre_Personal_Info?.email && (
                                    <div className="flex items-center gap-2 text-gray-600">
                                        <Mail size={14} className="text-blue-600" />
                                        <span className="text-xs">{Lettre_Personal_Info.email}</span>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Company Info Card */}
                        <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
                            <div className="flex items-center gap-2 mb-4">
                                <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                                    <Building2 size={16} className="text-purple-600" />
                                </div>
                                <h3 className="font-bold text-gray-800">Entreprise</h3>
                            </div>
                            <div className="space-y-2 text-sm">
                                <p className="font-bold text-gray-900">{Recipient_Info?.entreprise || "Nom de l'Entreprise"}</p>
                                {Recipient_Info?.nom && (
                                    <p className="text-gray-600">{Recipient_Info.nom}</p>
                                )}
                                {Recipient_Info?.adresse && (
                                    <p className="text-gray-600">{Recipient_Info.adresse}</p>
                                )}
                                <p className="text-xs text-gray-500 mt-3">
                                    {currentDate}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Object Section */}
                    <div className="px-8 pb-6">
                        <div className="bg-linear-to-r from-blue-50 to-purple-50 rounded-2xl p-6 border-l-4 border-blue-600">
                            <div className="flex items-center gap-2 mb-2">
                                <Target size={20} className="text-blue-600" />
                                <span className="font-bold text-gray-700 text-sm uppercase tracking-wide">
                                    Objet
                                </span>
                            </div>
                            <p className="text-gray-800 font-semibold">
                                {Letter_Content?.objet || "Objet de la lettre"}
                            </p>
                        </div>
                    </div>

                    {/* Content Section */}
                    <div className="px-8 pb-8">
                        <div className="bg-white rounded-2xl p-8 space-y-5 text-sm text-gray-700 leading-relaxed">
                            <p className="font-semibold text-gray-800">{Letter_Content?.salutation || "Madame, Monsieur,"}</p>

                            <div className="space-y-4">
                                {/* Introduction */}
                                {Letter_Content?.introduction && (
                                    <div className="pl-4 border-l-2 border-blue-200">
                                        <p>{Letter_Content.introduction}</p>
                                    </div>
                                )}

                                {/* Motivation & Compétences */}
                                {(Letter_Content?.motivation || Letter_Content?.competences) && (
                                    <div className="bg-linear-to-r from-blue-50 to-indigo-50 rounded-xl p-5">
                                        <div className="flex items-start gap-3">
                                            <Sparkles
                                                size={20}
                                                className="text-indigo-600 mt-1 shrink-0"
                                            />
                                            <div className="space-y-3">
                                                {Letter_Content?.motivation && (
                                                    <p>{Letter_Content.motivation}</p>
                                                )}
                                                {Letter_Content?.competences && (
                                                    <p>{Letter_Content.competences}</p>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {/* Valeur Ajoutée */}
                                {Letter_Content?.valeurAjoutee && (
                                    <p>{Letter_Content.valeurAjoutee}</p>
                                )}

                                {/* Conclusion */}
                                {Letter_Content?.conclusion && (
                                    <p className="pt-3">{Letter_Content.conclusion}</p>
                                )}

                                {/* Signature finale */}
                                <p className="pt-3">
                                    {Letter_Content?.signature || "Cordialement,"}
                                </p>
                            </div>

                            {/* Signature */}
                            <div className="flex justify-end items-center gap-8 pt-6 mt-6 border-t border-gray-200">
                                <div className="text-right">
                                    <p className="font-black text-gray-800 text-lg mb-1">
                                        {Lettre_Personal_Info?.prenom} {Lettre_Personal_Info?.nom}
                                    </p>
                                    <p className="text-xs text-gray-500 italic">
                                        P.J. : Curriculum Vitae
                                    </p>
                                </div>
                                <div className="w-20 h-20 bg-linear-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center">
                                    <span className="text-2xl font-black text-white">
                                        {Lettre_Personal_Info?.prenom?.charAt(0) || ""}{Lettre_Personal_Info?.nom?.charAt(0) || ""}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Footer */}
                    <div className="h-3 bg-linear-to-r from-blue-600 via-indigo-600 to-purple-600"></div>
                </div>
            </div>
        </div>
    );
}
