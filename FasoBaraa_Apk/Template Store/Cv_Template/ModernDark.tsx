/* eslint-disable @next/next/no-img-element */
import { useCV_PreConfig_General_Info, useCVPreConfig_1, useCVPreConfig_2, useCVPreConfig_3 } from "@/lib/zustand/CV/CVPréConfigStore";
import { useCVBuildStore } from "@/lib/zustand/StoreContext";
import { Mail, MapPin, Phone } from "lucide-react";
import { useMemo } from "react";
import { v4 } from "uuid";

// Type pour unifier l'accès aux données
type DisplayData = {
    Personal_Info: any;
    Etude: any[];
    Experience: any[];
    Formation: any[];
    Projets: any[];
    Skills: any[];
    Langues: any[];
    CentresInteret: any[];
};

export default function ModernDark() {
    const { GeneralInfo } = useCV_PreConfig_General_Info();

    // Stores
    const CVBuild = useCVBuildStore();
    const CVPreConfig1 = useCVPreConfig_1();
    const CVPreConfig2 = useCVPreConfig_2();
    const CVPreConfig3 = useCVPreConfig_3();

    const BuildType = GeneralInfo.CurrentUseEmplacement === "null" ? "Complete" : "Pré-Configuré";
    const currentEmplacement = GeneralInfo.CurrentUseEmplacement;

    // Unification de la source de données
    const data: DisplayData = useMemo(() => {
        if (BuildType === "Pré-Configuré") {
            let store;
            if (currentEmplacement === "1") store = CVPreConfig1;
            else if (currentEmplacement === "2") store = CVPreConfig2;
            else if (currentEmplacement === "3") store = CVPreConfig3;
            else store = CVPreConfig1;

            return {
                Personal_Info: store.Personal_Info.data,
                Etude: store.Etude.data,
                Experience: store.Experience.data,
                Formation: store.Formation.data,
                Projets: store.Projets.data,
                Skills: store.Skills.data,
                Langues: store.Langues.data,
                CentresInteret: store.CentresInteret.data,
            };
        } else {
            return {
                Personal_Info: CVBuild.Personal_Info,
                Etude: CVBuild.Etude,
                Experience: CVBuild.Experience,
                Formation: CVBuild.Formation,
                Projets: CVBuild.Projets,
                Skills: CVBuild.Skills,
                Langues: CVBuild.Langues,
                CentresInteret: CVBuild.CentresInteret,
            };
        }
    }, [BuildType, currentEmplacement, CVPreConfig1, CVPreConfig2, CVPreConfig3, CVBuild]);

    const { Personal_Info, Etude, Experience, Skills, Langues } = data;

    // Helpers de rendu
    const getValue = (field: any): string => {
        if (!field) return "";
        if (typeof field === "string") return field;
        if (field.value !== undefined && field.value !== null) return String(field.value);
        return "";
    };

    const getArray = (arr: any[] | undefined) => arr || [];

    const getStyle = (field: any): React.CSSProperties => {
        if (!field || !field.style) return {};
        const style = field.style;
        return {
            color: style.color || undefined,
            fontSize: style.fontSize || undefined,
            fontWeight: style.fontWeight || undefined,
            fontStyle: style.fontStyle || undefined,
            textDecoration: style.textDecoration || undefined,
            fontFamily: style.fontFamily || undefined,
        };
    };

    return (
        <div className="w-[210mm] min-h-[297mm] relative bg-white shadow-2xl flex flex-row overflow-hidden mx-auto">
            {/* Colonne Gauche - Section Sombre */}
            <div className="w-1/3 bg-gray-900 text-white p-8 flex flex-col">
                {/* Image de profil */}
                <div className="mb-6">
                    <div className="w-48 h-48 mx-auto bg-gray-800 rounded-lg overflow-hidden border-4 border-gray-800 shadow-xl">
                        <img
                            src={getValue(Personal_Info?.photoProfil) || "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop"}
                            alt="Profile"
                            className="w-full h-full object-cover"
                        />
                    </div>
                </div>

                {/* Nom & Titre */}
                <div className="mb-8">
                    <h1 className="text-4xl font-bold mb-1" style={getStyle(Personal_Info?.nom)}>
                        {getValue(Personal_Info?.nom)}
                    </h1>
                    <h1 className="text-4xl font-bold mb-4" style={getStyle(Personal_Info?.prenom)}>
                        {getValue(Personal_Info?.prenom)}
                    </h1>
                    <div className="border-t-2 border-orange-500 w-16 mb-4"></div>
                    <p className="text-sm tracking-widest text-gray-400 uppercase font-medium" style={getStyle(Personal_Info?.profession)}>
                        {getValue(Personal_Info?.profession)}
                    </p>
                </div>

                {/* Compétences */}
                {getArray(Skills).length > 0 && (
                    <div className="mb-8">
                        <h2 className="text-xl font-bold mb-4 tracking-wide border-b border-gray-800 pb-2">
                            Compétences
                        </h2>
                        <ul className="space-y-2 text-sm text-gray-300">
                            {getArray(Skills).map((e: any) => (
                                <li key={v4()} className="flex items-center gap-2">
                                    <span className="w-1.5 h-1.5 bg-orange-500 rounded-full"></span>
                                    {e.text?.value || e.text}
                                </li>
                            ))}
                        </ul>
                    </div>
                )}

                {/* Langues */}
                {getArray(Langues).length > 0 && (
                    <div className="mt-auto">
                        <h2 className="text-xl font-bold mb-4 tracking-wide border-b border-gray-800 pb-2">LANGUES</h2>
                        <div className="space-y-4 text-sm text-gray-300">
                            {getArray(Langues).map((item: any) => (
                                <div key={v4()}>
                                    <p className="font-semibold text-white mb-1">{item.text?.value || item.text}</p>
                                    <div className="flex gap-1 mt-1">
                                        {[...Array(5)].map((_, i) => (
                                            <div
                                                key={v4()}
                                                className={`w-8 h-1.5 ${i < (item.rate || 0) ? 'bg-orange-500' : 'bg-gray-700'}`}
                                            ></div>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>

            {/* Colonne Droite - Section Claire */}
            <div className="w-2/3 p-8 flex flex-col">
                {/* Profil */}
                <div className="mb-10">
                    <h2 className="text-2xl font-bold mb-4 text-gray-900 flex items-center gap-2">
                        <span className="w-8 h-0.5 bg-orange-500"></span>
                        PROFIL
                    </h2>
                    <p className="text-sm text-gray-600 leading-relaxed italic" style={getStyle(Personal_Info?.description)}>
                        {getValue(Personal_Info?.description)}
                    </p>
                </div>

                {/* Diplômes */}
                {getArray(Etude).length > 0 && (
                    <div className="mb-10">
                        <h2 className="text-2xl font-bold mb-4 text-gray-900 flex items-center gap-2">
                            <span className="w-8 h-0.5 bg-orange-500"></span>
                            DIPLÔMES
                        </h2>
                        <div className="space-y-6">
                            {getArray(Etude).map((item: any) => (
                                <div key={v4()} className="relative pl-4 border-l-2 border-gray-100">
                                    <p className="text-xs font-bold text-orange-600 mb-1">
                                        {getValue(item.dateDebut)?.slice(0, 4)} - {getValue(item.dateFin)?.slice(0, 4) || "Présent"}
                                    </p>
                                    <h3 className="font-bold text-gray-800 text-base" style={getStyle(item.diplome)}>{getValue(item.diplome)}</h3>
                                    <p className="text-gray-500 text-sm">{getValue(item.ecole)}</p>
                                    <p className="text-gray-600 text-xs mt-2" style={getStyle(item.description)}>{getValue(item.description)}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Expériences */}
                {getArray(Experience).length > 0 && (
                    <div className="mb-10">
                        <h2 className="text-2xl font-bold mb-4 text-gray-900 flex items-center gap-2">
                            <span className="w-8 h-0.5 bg-orange-500"></span>
                            EXPÉRIENCES
                        </h2>
                        <div className="space-y-6">
                            {getArray(Experience).map((item: any) => (
                                <div key={v4()} className="relative pl-4 border-l-2 border-gray-100">
                                    <p className="text-xs font-bold text-orange-600 mb-1">
                                        {getValue(item.dateDebut)?.slice(0, 7)} - {getValue(item.dateFin)?.slice(0, 7) || "Présent"}
                                    </p>
                                    <h3 className="font-bold text-gray-800 text-base" style={getStyle(item.poste)}>{getValue(item.poste)}</h3>
                                    <p className="text-gray-500 text-sm font-medium">{getValue(item.entreprise)}</p>
                                    <p className="text-gray-600 text-xs mt-2 leading-relaxed" style={getStyle(item.description)}>{getValue(item.description)}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Contact - Bas de page */}
                <div className="mt-auto bg-gray-900 text-white p-6 rounded-xl flex flex-wrap gap-6 shadow-lg">
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-orange-500 flex items-center justify-center">
                            <Phone className="w-4 h-4 text-white" />
                        </div>
                        <span className="text-sm font-medium" style={getStyle(Personal_Info?.telephone)}>{getValue(Personal_Info?.telephone)}</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-orange-500 flex items-center justify-center">
                            <Mail className="w-4 h-4 text-white" />
                        </div>
                        <span className="text-sm font-medium" style={getStyle(Personal_Info?.email)}>{getValue(Personal_Info?.email)}</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-orange-500 flex items-center justify-center">
                            <MapPin className="w-4 h-4 text-white" />
                        </div>
                        <span className="text-sm font-medium" style={getStyle(Personal_Info?.adresse)}>
                            {getValue(Personal_Info?.adresse)}
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
}
