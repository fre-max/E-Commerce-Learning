// //Template de lettre de motivation avec design indigo et photo de profil
import { useLettreData } from "@/app/Candidat/Lettre_Motivation/_Lettre/_Core/useLettreData";
import { Mail, MapPin, Phone } from "lucide-react";

export default function LettreMotivation() {
    const { Lettre_Personal_Info, Recipient_Info, Letter_Content } = useLettreData();

    // Format current date
    const currentDate = new Date().toLocaleDateString('fr-FR', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });

    return (
        <div className="min-h-screen bg-white p-8 relative overflow-hidden">
            {/* Decorative blobs */}
            <div
                className="absolute top-0 left-0 w-64 h-64 bg-indigo-500 rounded-full"
                style={{
                    transform: "translate(-30%, -30%)",
                    filter: "blur(40px)",
                    opacity: 0.3,
                }}
            ></div>
            <div
                className="absolute top-0 right-0 w-96 h-96 bg-indigo-200 rounded-full"
                style={{
                    transform: "translate(40%, -50%)",
                    filter: "blur(60px)",
                    opacity: 0.2,
                }}
            ></div>
            <div
                className="absolute bottom-0 right-0 w-full h-32 bg-indigo-500 rounded-tl-full"
                style={{ filter: "blur(1px)" }}
            ></div>
            <div className="absolute bottom-0 right-0 w-full h-24 bg-indigo-600"></div>

            {/* Content */}
            <div className="max-w-4xl mx-auto relative z-10">
                {/* Header */}
                <div className="text-center mb-12">
                    {/* Profile Image */}
                    <div className="inline-block mb-6">
                        <div className="w-56 h-56 rounded-full overflow-hidden border-8 border-white shadow-xl bg-indigo-100 flex items-center justify-center">
                            {Lettre_Personal_Info?.photoProfil ? (
                                <img
                                    src={typeof Lettre_Personal_Info.photoProfil === 'string' ? Lettre_Personal_Info.photoProfil : URL.createObjectURL(Lettre_Personal_Info.photoProfil)}
                                    alt={`${Lettre_Personal_Info?.prenom} ${Lettre_Personal_Info?.nom}`}
                                    className="w-full h-full object-cover"
                                />
                            ) : (
                                <span className="text-6xl font-bold text-indigo-600">
                                    {Lettre_Personal_Info?.prenom?.charAt(0) || ""}{Lettre_Personal_Info?.nom?.charAt(0) || ""}
                                </span>
                            )}
                        </div>
                    </div>

                    {/* Name and Title */}
                    <h1 className="text-5xl font-bold text-indigo-600 tracking-wider mb-3">
                        {Lettre_Personal_Info?.prenom?.toUpperCase()} {Lettre_Personal_Info?.nom?.toUpperCase()}
                    </h1>
                    <p className="text-xl text-gray-700 tracking-wide mb-8">
                        {Lettre_Personal_Info?.profession?.toUpperCase() || "VOTRE PROFESSION"}
                    </p>

                    {/* Contact Info */}
                    <div className="flex flex-wrap justify-center gap-8 text-sm">
                        {Lettre_Personal_Info?.adresse && (
                            <div className="flex items-center gap-2">
                                <div className="bg-indigo-600 p-2 rounded">
                                    <MapPin className="w-5 h-5 text-white" />
                                </div>
                                <div className="text-left">
                                    <p className="font-semibold">{Lettre_Personal_Info.adresse}</p>
                                </div>
                            </div>
                        )}

                        {Lettre_Personal_Info?.email && (
                            <div className="flex items-center gap-2">
                                <div className="bg-indigo-600 p-2 rounded">
                                    <Mail className="w-5 h-5 text-white" />
                                </div>
                                <div className="text-left">
                                    <p className="font-semibold">{Lettre_Personal_Info.email}</p>
                                </div>
                            </div>
                        )}

                        {Lettre_Personal_Info?.telephone && (
                            <div className="flex items-center gap-2">
                                <div className="bg-indigo-600 p-2 rounded">
                                    <Phone className="w-5 h-5 text-white" />
                                </div>
                                <div className="text-left">
                                    <p className="font-semibold">{Lettre_Personal_Info.telephone}</p>
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {/* Letter Content */}
                <div className="bg-white rounded-lg shadow-lg p-12 space-y-6 text-gray-800">
                    {/* Recipient Address */}
                    <div className="text-right text-sm mb-8">
                        <p>{currentDate}</p>
                        {Recipient_Info?.nom && <p>{Recipient_Info.nom}</p>}
                        {Recipient_Info?.entreprise && <p>{Recipient_Info.entreprise}</p>}
                        {Recipient_Info?.adresse && <p>{Recipient_Info.adresse}</p>}
                    </div>

                    {/* Object */}
                    <p className="font-bold">
                        {Letter_Content?.objet || "Objet : Candidature"}
                    </p>

                    {/* Salutation */}
                    <p>{Letter_Content?.salutation || "Madame, Monsieur,"}</p>

                    {/* Main Content */}
                    <div className="space-y-4">
                        {/* Introduction */}
                        {Letter_Content?.introduction && (
                            <p className="text-justify leading-relaxed">
                                {Letter_Content.introduction}
                            </p>
                        )}

                        {/* Motivation */}
                        {Letter_Content?.motivation && (
                            <p className="text-justify leading-relaxed">
                                {Letter_Content.motivation}
                            </p>
                        )}

                        {/* Compétences */}
                        {Letter_Content?.competences && (
                            <p className="text-justify leading-relaxed">
                                {Letter_Content.competences}
                            </p>
                        )}

                        {/* Valeur Ajoutée */}
                        {Letter_Content?.valeurAjoutee && (
                            <p className="text-justify leading-relaxed">
                                {Letter_Content.valeurAjoutee}
                            </p>
                        )}

                        {/* Conclusion */}
                        {Letter_Content?.conclusion && (
                            <p className="text-justify leading-relaxed">
                                {Letter_Content.conclusion}
                            </p>
                        )}
                    </div>

                    {/* Signature */}
                    <div className="text-right mt-12">
                        <p className="font-semibold text-lg">
                            {Lettre_Personal_Info?.prenom} {Lettre_Personal_Info?.nom}
                        </p>
                        <p className="text-sm text-gray-500 italic mt-2">
                            {Letter_Content?.signature || "Cordialement,"}
                        </p>
                    </div>
                </div>

                {/* Footer Text */}
                <div className="mt-8 text-right">
                    <p className="text-xs text-gray-400 transform rotate-90 origin-right absolute right-4 bottom-32">
                        MODÈLE DAKAR PAR « EMPLOIDAKAR.COM »
                    </p>
                </div>
            </div>
        </div>
    );
}
