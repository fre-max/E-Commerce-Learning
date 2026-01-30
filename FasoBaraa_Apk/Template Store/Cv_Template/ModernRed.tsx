/* eslint-disable @next/next/no-img-element */
import { useCV_PreConfig_General_Info, useCVPreConfig_1, useCVPreConfig_2, useCVPreConfig_3 } from "@/lib/zustand/CV/CVPréConfigStore";
import { useCVBuildStore } from "@/lib/zustand/StoreContext";
import { Mail, MapPin, Phone } from "lucide-react";
import { useMemo } from "react";
import { v4 } from "uuid";

// Unification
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

export default function ModernRed() {
    const { GeneralInfo } = useCV_PreConfig_General_Info();

    // Stores
    const CVBuild = useCVBuildStore();
    const CVPreConfig1 = useCVPreConfig_1();
    const CVPreConfig2 = useCVPreConfig_2();
    const CVPreConfig3 = useCVPreConfig_3();

    const BuildType = GeneralInfo.CurrentUseEmplacement === "null" ? "Complete" : "Pré-Configuré";
    const currentEmplacement = GeneralInfo.CurrentUseEmplacement;

    // Data Unification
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

    const { Personal_Info, Etude, Experience, Skills, CentresInteret } = data;

    // Helpers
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
        <div className="w-[210mm] h-[297mm] bg-white shadow-2xl rounded-2xl relative flex flex-col font-sans overflow-hidden">
            {/* Forme Décorative Rouge */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-red-600 rounded-bl-full transform translate-x-32 -translate-y-16 z-0 shadow-2xl"></div>

            <div className="relative z-10 flex min-h-[297mm] h-fit grow">
                {/* Colonne Gauche */}
                <div className="w-5/12 p-12 pr-8 flex flex-col self-stretch">
                    {/* Header */}
                    <div className="mb-12">
                        <h1 className="text-5xl font-black text-red-600 leading-[1.1] mb-2 uppercase tracking-tighter" style={getStyle(Personal_Info?.prenom)}>
                            {getValue(Personal_Info?.prenom)}
                        </h1>
                        <h1 className="text-5xl font-black text-red-600 leading-[1.1] mb-6 uppercase tracking-tighter" style={getStyle(Personal_Info?.nom)}>
                            {getValue(Personal_Info?.nom)}
                        </h1>
                        <div className="inline-block bg-red-600 text-white px-4 py-1.5 text-xs font-black uppercase tracking-[0.2em]" style={getStyle(Personal_Info?.profession)}>
                            {getValue(Personal_Info?.profession)}
                        </div>
                    </div>

                    {/* Contact Section */}
                    <div className="mb-10">
                        <h2 className="text-sm font-black text-red-600 mb-6 uppercase tracking-widest flex items-center gap-3">
                            <span className="w-8 h-[2px] bg-red-600"></span>
                            Contact
                        </h2>
                        <div className="space-y-4">
                            {getValue(Personal_Info?.adresse) && (
                                <div className="flex items-start gap-4 text-sm group">
                                    <div className="w-8 h-8 rounded-full bg-red-50 flex items-center justify-center shrink-0 group-hover:bg-red-600 transition-colors">
                                        <MapPin size={14} className="text-red-600 group-hover:text-white" />
                                    </div>
                                    <span className="text-gray-700 font-medium leading-tight" style={getStyle(Personal_Info?.adresse)}>{getValue(Personal_Info?.adresse)}</span>
                                </div>
                            )}
                            {getValue(Personal_Info?.telephone) && (
                                <div className="flex items-center gap-4 text-sm group">
                                    <div className="w-8 h-8 rounded-full bg-red-50 flex items-center justify-center shrink-0 group-hover:bg-red-600 transition-colors">
                                        <Phone size={14} className="text-red-600 group-hover:text-white" />
                                    </div>
                                    <span className="text-gray-700 font-medium" style={getStyle(Personal_Info?.telephone)}>{getValue(Personal_Info?.telephone)}</span>
                                </div>
                            )}
                            {getValue(Personal_Info?.email) && (
                                <div className="flex items-center gap-4 text-sm group">
                                    <div className="w-8 h-8 rounded-full bg-red-50 flex items-center justify-center shrink-0 group-hover:bg-red-600 transition-colors">
                                        <Mail size={14} className="text-red-600 group-hover:text-white" />
                                    </div>
                                    <span className="text-gray-700 font-medium break-all" style={getStyle(Personal_Info?.email)}>{getValue(Personal_Info?.email)}</span>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Expériences Section - Part 1 (Left Col) */}
                    <div className="mb-10">
                        <h2 className="text-sm font-black text-red-600 mb-6 uppercase tracking-widest flex items-center gap-3">
                            <span className="w-8 h-[2px] bg-red-600"></span>
                            Expériences
                        </h2>
                        <div className="space-y-6">
                            {getArray(Experience).slice(0, 2).map((item: any) => (
                                <div key={v4()} className="relative">
                                    <h3 className="text-sm font-black text-gray-900 mb-1 uppercase" style={getStyle(item.poste)}>{getValue(item.poste)}</h3>
                                    <p className="text-xs text-red-600 font-bold mb-1 uppercase tracking-wider">{getValue(item.entreprise)}</p>
                                    <p className="text-[10px] font-black text-gray-400 mb-2">
                                        {getValue(item.dateDebut)?.slice(0, 7)} - {getValue(item.dateFin)?.slice(0, 7) || "PRÉSENT"}
                                    </p>
                                    <p className="text-xs text-gray-500 leading-relaxed line-clamp-3 italic" style={getStyle(item.description)}>{getValue(item.description)}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Skills Section */}
                    <div className="mt-auto">
                        <h2 className="text-sm font-black text-red-600 mb-6 uppercase tracking-widest flex items-center gap-3">
                            <span className="w-8 h-[2px] bg-red-600"></span>
                            Aptitudes
                        </h2>
                        <div className="flex flex-wrap gap-2">
                            {getArray(Skills).map((item: any) => (
                                <span key={v4()} className="bg-red-600 text-white px-3 py-1 text-[10px] font-black uppercase tracking-wider rounded-sm shadow-sm">
                                    {item.text?.value || item.text}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Colonne Droite */}
                <div className="w-7/12 p-12 pl-8 flex flex-col pt-16 self-stretch">
                    {/* Photo de profil */}
                    <div className="w-64 h-80 rounded-[40px] overflow-hidden border-[12px] border-white shadow-2xl bg-gray-100 mb-12 self-end mr-4">
                        <img
                            src={getValue(Personal_Info?.photoProfil) || "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=600&fit=crop"}
                            alt="Profile"
                            className="w-full h-full object-cover"
                        />
                    </div>

                    {/* Profil / Description */}
                    <div className="mb-12">
                        <h2 className="text-sm font-black text-red-600 mb-4 uppercase tracking-widest flex items-center justify-end gap-3">
                            Profil
                            <span className="w-12 h-[2px] bg-red-600"></span>
                        </h2>
                        <p className="text-sm text-gray-600 text-right leading-relaxed font-medium" style={getStyle(Personal_Info?.description)}>
                            {getValue(Personal_Info?.description)}
                        </p>
                    </div>

                    {/* Formations Section */}
                    <div className="mb-12">
                        <h2 className="text-sm font-black text-red-600 mb-6 uppercase tracking-widest flex items-center justify-end gap-3">
                            Cursus Scolaire
                            <span className="w-12 h-[2px] bg-red-600"></span>
                        </h2>

                        <div className="space-y-8 text-right">
                            {getArray(Etude).map((item: any) => (
                                <div key={v4()}>
                                    <h3 className="text-sm font-black text-gray-900 mb-1 uppercase" style={getStyle(item.diplome)}>
                                        {getValue(item.diplome)}
                                    </h3>
                                    <p className="text-xs font-bold text-red-600 mb-2 uppercase">
                                        {getValue(item.ecole)} | {getValue(item.dateDebut)?.slice(0, 4)} - {getValue(item.dateFin)?.slice(0, 4)}
                                    </p>
                                    <p className="text-xs text-gray-500 leading-relaxed italic" style={getStyle(item.description)}>
                                        {getValue(item.description)}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Interests */}
                    <div className="mt-auto">
                        <h2 className="text-sm font-black text-red-600 mb-6 uppercase tracking-widest flex items-center justify-end gap-3">
                            Passions
                            <span className="w-12 h-[2px] bg-red-600"></span>
                        </h2>
                        <div className="flex flex-wrap gap-3 justify-end">
                            {getArray(CentresInteret).map((item: any) => (
                                <div key={v4()} className="flex items-center gap-2 text-[11px] font-black text-gray-700 uppercase italic">
                                    <span>{item.text?.value || item.text}</span>
                                    <div className="w-1.5 h-1.5 bg-red-600 rounded-full"></div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
